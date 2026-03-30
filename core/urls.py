from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    CategoryViewSet, ProductViewSet, OrderViewSet, OrderItemViewSet,
    HomeView, ProductDetailView, CartView, CheckoutTemplateView, SuccessView, CheckoutAPIView
)

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'products', ProductViewSet)
router.register(r'orders', OrderViewSet)
router.register(r'order-items', OrderItemViewSet)

urlpatterns = [
    # Páginas HTML (Frontend)
    path('', HomeView.as_view(), name='home'),
    path('product/<int:pk>/', ProductDetailView.as_view(), name='product_detail'),
    path('cart/', CartView.as_view(), name='cart'),
    path('checkout/', CheckoutTemplateView.as_view(), name='checkout'),
    path('success/', SuccessView.as_view(), name='success'),
    
    # API Endpoints (Backend)
    path('api/', include(router.urls)),
    path('api/checkout/', CheckoutAPIView.as_view(), name='api_checkout'),
]
