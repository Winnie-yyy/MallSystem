from django.contrib import admin
from .models import Product, Category, ProductImage

# 商品分类管理界面
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'parent', 'created_at']
    search_fields = ['name']
    list_filter = ['parent']

# 商品管理界面
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'price', 'stock', 'category', 'created_at', 'updated_at']
    search_fields = ['name', 'category__name']
    list_filter = ['category']
    ordering = ['-created_at']  # 按照创建时间倒序排序

# 商品图片管理界面
class ProductImageAdmin(admin.ModelAdmin):
    list_display = ['product', 'image_url']
    search_fields = ['product__name']

# 注册模型到 Django Admin
admin.site.register(Category, CategoryAdmin)
admin.site.register(Product, ProductAdmin)
admin.site.register(ProductImage, ProductImageAdmin)

def make_inactive(modeladmin, request, queryset):
    queryset.update(is_active=False)

make_inactive.short_description = 'Mark selected products as inactive'

class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'price', 'stock', 'category', 'created_at', 'updated_at']
    actions = [make_inactive]  # 注册批量操作