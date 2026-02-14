from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User  # 如果你有自定义用户模型

class CustomUserAdmin(UserAdmin):
    model = User
    list_display = ['username', 'email', 'is_staff', 'date_joined', 'is_active']
    list_filter = ['is_staff', 'is_active']
    search_fields = ['username', 'email']
    ordering = ['-date_joined']

# 注册自定义用户模型
admin.site.register(User, CustomUserAdmin)