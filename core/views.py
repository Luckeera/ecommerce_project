from django.db import transaction
from rest_framework import viewsets, permissions, filters, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from django.views.generic import TemplateView
from .models import Category, Product, Order, OrderItem
from .serializers import CategorySerializer, ProductSerializer, OrderSerializer, OrderItemSerializer

# Views para Renderização de HTML
class HomeView(TemplateView):
    template_name = 'core/index.html'

class ProductDetailView(TemplateView):
    template_name = 'core/product_detail.html'

class CartView(TemplateView):
    template_name = 'core/cart.html'

class CheckoutTemplateView(TemplateView):
    template_name = 'core/checkout.html'

class SuccessView(TemplateView):
    template_name = 'core/success.html'

# ViewSets da API (DRF)
class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category']
    search_fields = ['name', 'description']
    ordering_fields = ['price', 'name']

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

    def get_queryset(self):
        user = self.request.user
        if not user.is_authenticated:
            return Order.objects.none()
        if user.is_staff:
            return Order.objects.all()
        return Order.objects.filter(user=user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def get_permissions(self):
        return [permissions.IsAuthenticated()]

class OrderItemViewSet(viewsets.ModelViewSet):
    queryset = OrderItem.objects.all()
    serializer_class = OrderItemSerializer

    def get_permissions(self):
        return [permissions.IsAuthenticated()]

# Lógica de Checkout (API)
class CheckoutAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    @transaction.atomic
    def post(self, request):
        items_data = request.data.get('items', [])
        
        if not items_data:
            return Response({'error': 'Carrinho vazio'}, status=status.HTTP_400_BAD_REQUEST)

        # 1. Criar o Pedido
        order = Order.objects.create(user=request.user)

        # 2. Processar Itens e Validar Estoque
        for item in items_data:
            product_id = item.get('product_id')
            quantity = item.get('quantity')

            try:
                product = Product.objects.select_for_update().get(id=product_id)
            except Product.DoesNotExist:
                transaction.set_rollback(True)
                return Response({'error': f'Produto ID {product_id} não encontrado'}, status=status.HTTP_404_NOT_FOUND)

            if product.stock < quantity:
                transaction.set_rollback(True)
                return Response({'error': f'Estoque insuficiente para o produto: {product.name}'}, status=status.HTTP_400_BAD_REQUEST)

            # 3. Criar OrderItem
            OrderItem.objects.create(
                order=order,
                product=product,
                quantity=quantity,
                price=product.price
            )

            # 4. Decrementar Estoque
            product.stock -= quantity
            product.save()

        return Response({'success': 'Pedido criado com sucesso', 'order_id': order.id}, status=status.HTTP_201_CREATED)
