from django.core.exceptions import ValidationError
import re


class PasswordValidator:
    """密码强度验证器"""

    @staticmethod
    def validate(password):
        errors = []

        # 长度检查
        if len(password) < 8:
            errors.append("密码长度至少8位")

        # 复杂性检查
        if not re.search(r'[A-Z]', password):
            errors.append("必须包含至少一个大写字母")
        if not re.search(r'[a-z]', password):
            errors.append("必须包含至少一个小写字母")
        if not re.search(r'\d', password):
            errors.append("必须包含至少一个数字")
        if not re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
            errors.append("必须包含至少一个特殊字符")

        # 常见弱密码检查
        weak_passwords = ['12345678', 'password']
        if password.lower() in weak_passwords:
            errors.append("密码过于简单，请使用更复杂的密码")

        if errors:
            raise ValidationError(errors)

        return password

    @staticmethod
    def get_help_text():
        return "密码需包含大小写字母、数字、特殊字符，且长度不少于8位"


class EmailValidator:
    """邮箱格式验证器"""

    @staticmethod
    def validate(email):
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        if not re.match(pattern, email):
            raise ValidationError("邮箱格式不正确")

        # 检查临时邮箱
        disposable_domains = ['tempmail.com', '10minutemail.com']
        domain = email.split('@')[1]
        if domain in disposable_domains:
            raise ValidationError("不支持临时邮箱")

        return email


class PhoneValidator:
    """手机号验证器"""

    @staticmethod
    def validate(phone):
        # 中国手机号验证
        pattern = r'^1[3-9]\d{9}$'
        if not re.match(pattern, phone):
            raise ValidationError("手机号格式不正确（支持中国手机号）")
        return phone