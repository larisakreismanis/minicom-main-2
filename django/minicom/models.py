from django.db import models

class User(models.Model):
  email = models.EmailField(max_length=254)

  @classmethod
  def get_or_create_from_email(clazz, email):
    email = email.lower()
    try:
      return clazz.objects.get(email=email)
    except clazz.DoesNotExist:
      pass
    user = clazz(email=email)
    user.save()
    return user

  @classmethod
  def get_from_email(clazz, email):
    return clazz.objects.get(email=email)

  def unread_messages(self):
    return self.message_set.filter(is_read=False)

  def unread_count(self):
    return self.unread_messages().count()

  def __str__(self):
    return self.email


class Message(models.Model):
  to_user = models.ForeignKey(User, on_delete=models.PROTECT)
  message = models.TextField()
  is_read = models.BooleanField(default=False)
  message_priority = models.IntegerField(default=1)

  @classmethod
  def for_user_and_id(clazz, user, message_id):
    return clazz.objects.get(to_user=user, id=message_id)

  def mark_read(self):
    self.is_read = True
    self.save()

  def __str__(self):
    return "To={} Read?={} Message={}".format(self.to_user, self.is_read, self.message)
