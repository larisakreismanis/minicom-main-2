import json

from django.http import HttpResponse

from minicom.models import User, Message

def render_to_json(content, **kwargs):
  return HttpResponse(json.dumps(content), content_type='application/json', **kwargs)


def ping(request):
  email = request.POST.get('email', None)
  if not email:
    return render_to_json({'error': 'Missing required parameter: email.'}, status=400)
  user = User.get_or_create_from_email(email)

  return render_to_json(
    [{'id': message.id, 'content': message.message}
                        for message in user.unread_messages()]
  )


def mark_as_read(request):
  message_id = request.POST.get('message_id', None)
  email = request.POST.get('email', None)
  if not (email and message_id):
    return render_to_json({'error': 'Missing required parameters: email, message_id.'}, status=400)

  try:
    message = Message.for_user_and_id(User.get_from_email(email), message_id)
  except User.DoesNotExist:
    return render_to_json({'error': 'No user found with that address.'}, status=404)
  except Message.DoesNotExist:
    return render_to_json({'error': 'No message found with that id.'}, status=404)

  message.mark_read()
  return render_to_json({'success': 'Marked as read.'})

def users(request):
  return render_to_json(
    [{'id': user.id, 'email': user.email }
                        for user in User.objects.all()]
  )



def send_message(request):
  email = request.POST.get('email', None)
  message_text = request.POST.get('content', None)
  if not (email and message_text):
    return render_to_json({'error': 'Missing required parameters: email, content.'}, status=400)

  user = User.get_or_create_from_email(email)
  message = Message(to_user=user, message=message_text)
  message.save()

  return render_to_json({'success': 'Your message was sent.'})

# def send_customer_message(request):
#   message_text = request.POST.get('content', None)
#   if not (message_text):
#     return render_to_json({'error': 'Missing required parameters: content.'}, status=400)
  
#   user = User.get_or_create_from_email(email)
#   message = Message(to_user=user, message=message_text)
#   message.save()

#   return render_to_json({'success': 'Your message was sent to the admin.'})

def send_customer_message(request):
  sender_email = request.POST.get('email', None)
  message_text = request.POST.get('content', None)

  if not (sender_email and message_text):
    return render_to_json({'error': 'Missing required parameters: email, content.'}, status=400)

  # all customer messages go to a single admin inbox
  admin_email = "admin@minicom.local"
  admin_user = User.get_or_create_from_email(admin_email)

  # include sender in the message so admin can see who it’s from
  full_text = f"From {sender_email}: {message_text}"

  message = Message(to_user=admin_user, message=full_text)
  message.save()

  return render_to_json({'success': 'Your message was sent to the admin.'})
