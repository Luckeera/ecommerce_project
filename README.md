# Tech Store - E-commerce

Uma plataforma de e-commerce completa para produtos de tecnologia, desenvolvida com **Django**, **Django REST Framework (DRF)** e **Vanilla JavaScript**. O projeto utiliza uma arquitetura híbrida, onde o Django serve os templates iniciais e o JavaScript consome a API para uma experiência dinâmica.

## 🚀 Funcionalidades

- **Catálogo de Produtos:** Listagem dinâmica com filtros por categoria e busca por nome/descrição.
- **Carrinho de Compras:** Gerenciamento no lado do cliente via `LocalStorage` (os itens permanecem ao navegar pelas telas).
- **Checkout Atômico:** Processo de finalização de compra com validação de estoque em tempo real e transações seguras no banco de dados.
- **Painel Administrativo:** Interface completa para gestão de produtos, categorias e pedidos.
- **API RESTful:** Endpoints documentados e prontos para integração com outros serviços.

## 🛠️ Tecnologias Utilizadas

- **Backend:** Python 3.x, Django 6.x, Django REST Framework.
- **Frontend:** Django Templates, Tailwind CSS (via CDN), JavaScript Vanilla (Fetch API).
- **Banco de Dados:** SQLite (padrão de desenvolvimento).
- **Segurança:** Proteção CSRF e validação de permissões (Admin vs Usuário comum).

## 📂 Estrutura do Projeto

```text
ecommerce/
├── core/               # App principal com toda a lógica
│   ├── static/core/js/ # Lógica do Frontend (Carrinho e API)
│   ├── templates/core/ # Interfaces HTML (Tailwind CSS)
│   ├── management/     # Comandos customizados (Seeder)
│   ├── models.py       # Definição de Produto, Categoria e Pedido
│   └── views.py        # ViewSets da API e Views de Template
├── setup/              # Configurações globais do projeto
└── manage.py
```

## ⚙️ Instalação e Configuração

1. **Clone o repositório:**
   ```bash
   git clone <url-do-repositorio>
   cd ecommerce
   ```

2. **Crie e ative o ambiente virtual:**
   ```bash
   python -m venv venv
   # No Windows:
   .\venv\Scripts\activate
   # No Linux/Mac:
   source venv/bin/activate
   ```

3. **Instale as dependências:**
   ```bash
   pip install django djangorestframework django-filter
   ```

4. **Execute as migrações:**
   ```bash
   python manage.py migrate
   ```

## 🧪 Populando o Banco (Seeder)

Para facilitar os testes, criamos um comando que popula o banco de dados com categorias, produtos premium e fotos reais automaticamente. Além disso, ele cria um superusuário padrão.

Execute o comando abaixo no terminal:
```bash
python manage.py seed
```

**Credenciais do Admin criadas pelo Seeder:**
- **Usuário:** `admin`
- **Senha:** `admin123`

## 🖥️ Executando o Projeto

Inicie o servidor de desenvolvimento:
```bash
python manage.py runserver
```

Acesse:
- **Loja:** [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
- **API:** [http://127.0.0.1:8000/api/](http://127.0.0.1:8000/api/)
- **Admin:** [http://127.0.0.1:8000/admin/](http://127.0.0.1:8000/admin/)

---
Desenvolvido como projeto prático de Engenharia de Software.
