from django.contrib import admin
from .models import User, Message

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ('id', 'email')
    search_fields = ('email',)
    readonly_fields = ('id',)

@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ('id', 'to_user', 'message', 'is_read')
    list_filter = ('is_read',)
    search_fields = ('to_user__email', 'message')
    readonly_fields = ('id',)