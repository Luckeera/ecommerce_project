from django.core.management.base import BaseCommand
from core.models import Category, Product
from django.contrib.auth.models import User
import random

class Command(BaseCommand):
    help = 'Popula o banco de dados com dados iniciais para teste'

    def handle(self, *args, **kwargs):
        self.stdout.write('Iniciando o seeding...')

        # 1. Criar Superuser se não existir
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@techstore.com', 'admin123')
            self.stdout.write(self.style.SUCCESS('Superusuário "admin" criado (senha: admin123)'))

        # 2. Categorias
        categories_data = ['Smartphones', 'Laptops', 'Acessórios', 'Gaming', 'Smart Home']
        categories = {}
        for name in categories_data:
            cat, created = Category.objects.get_or_create(name=name)
            categories[name] = cat

        # 3. Produtos
        products_data = [
            {
                'name': 'iPhone 15 Pro',
                'description': 'O chip A17 Pro é um monstro. Titanium design.',
                'price': 8999.00,
                'stock': 15,
                'category': categories['Smartphones'],
                'image': 'https://source.unsplash.com/800x600/?iphone,apple,smartphone'
            },
            {
                'name': 'MacBook Air M2',
                'description': 'Superfino, super-rápido e com tela Liquid Retina.',
                'price': 7500.00,
                'stock': 10,
                'category': categories['Laptops'],
                'image': 'https://source.unsplash.com/800x600/?macbook,laptop,apple'
            },
            {
                'name': 'Teclado Mecânico RGB',
                'description': 'Switches Blue, iluminação customizável e anti-ghosting.',
                'price': 350.00,
                'stock': 50,
                'category': categories['Acessórios'],
                'image': 'https://source.unsplash.com/800x600/?mechanical,keyboard,rgb'
            },
            {
                'name': 'Monitor Gamer 144Hz',
                'description': 'Tela curva de 27 polegadas com tempo de resposta de 1ms.',
                'price': 1200.00,
                'stock': 8,
                'category': categories['Gaming'],
                'image': 'https://source.unsplash.com/800x600/?gaming,monitor,setup'
            },
            {
                'name': 'Alexa Echo Dot 5',
                'description': 'A smart speaker mais popular com Alexa e som de qualidade.',
                'price': 400.00,
                'stock': 30,
                'category': categories['Smart Home'],
                'image': 'https://source.unsplash.com/800x600/?smart,speaker,alexa'
            },
            {
                'name': 'Samsung Galaxy S23 Ultra',
                'description': 'Câmera de 200MP e caneta S Pen integrada.',
                'price': 6500.00,
                'stock': 12,
                'category': categories['Smartphones'],
                'image': 'https://source.unsplash.com/800x600/?samsung,galaxy,smartphone'
            }
        ]

        for p_data in products_data:
            Product.objects.get_or_create(
                name=p_data['name'],
                defaults={
                    'description': p_data['description'],
                    'price': p_data['price'],
                    'stock': p_data['stock'],
                    'category': p_data['category'],
                    'image_url': p_data['image']
                }
            )

        self.stdout.write(self.style.SUCCESS('Banco de dados populado com sucesso!'))
