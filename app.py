from flask import Flask, request, jsonify, send_from_directory
from datetime import datetime
import os

app = Flask(__name__, static_folder='.', static_url_path='')


# In-memory data store matching your frontend demo
PRODUCTS = [
    # Plants
    {
        'id': 1,
        'name': 'Monstera Deliciosa',
        'description': 'Beautiful split-leaf plant perfect for modern homes',
        'price': 199,
        'product_type': 'plants',
        'subcategory': 'indoor',
        'emoji': '🌿',
        'is_active': True,
        'is_featured': True,
    },
    {
        'id': 2,
        'name': 'Snake Plant',
        'description': 'Low-maintenance air purifying plant',
        'price': 99,
        'product_type': 'plants',
        'subcategory': 'indoor',
        'emoji': '🌲',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 3,
        'name': 'Fiddle Leaf Fig',
        'description': 'Statement plant with large glossy leaves',
        'price': 150,
        'product_type': 'plants',
        'subcategory': 'indoor',
        'emoji': '🌳',
        'is_active': True,
        'is_featured': True,
    },
    {
        'id': 4,
        'name': 'Peace Lily',
        'description': 'Elegant flowering houseplant',
        'price': 180,
        'product_type': 'plants',
        'subcategory': 'indoor',
        'emoji': '🍀',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 5,
        'name': 'Rubber Plant',
        'description': 'Classic houseplant with thick, glossy leaves',
        'price': 80,
        'product_type': 'plants',
        'subcategory': 'indoor',
        'emoji': '🌱',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 6,
        'name': 'Rose Bush',
        'description': 'Beautiful blooming roses for your garden',
        'price': 140,
        'product_type': 'plants',
        'subcategory': 'outdoor',
        'emoji': '🌹',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 7,
        'name': 'Lavender Plant',
        'description': 'Fragrant purple flowers, perfect for aromatherapy',
        'price': 120,
        'product_type': 'plants',
        'subcategory': 'outdoor',
        'emoji': '🌴',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 8,
        'name': 'Succulent Collection',
        'description': 'Assorted mini succulents in decorative pots',
        'price': 99,
        'product_type': 'plants',
        'subcategory': 'succulents',
        'emoji': '🌵',
        'is_active': True,
        'is_featured': True,
    },
    {
        'id': 9,
        'name': 'Jade Plant',
        'description': 'Lucky money tree succulent',
        'price': 100,
        'product_type': 'plants',
        'subcategory': 'succulents',
        'emoji': '🍃',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 10,
        'name': 'Aloe Vera',
        'description': 'Healing plant with medicinal properties',
        'price': 20,
        'product_type': 'plants',
        'subcategory': 'succulents',
        'emoji': '🌿',
        'is_active': True,
        'is_featured': False,
    },
    # Flowers
    {
        'id': 11,
        'name': 'Red Rose Bouquet',
        'description': 'Classic dozen red roses',
        'price': 55.99,
        'product_type': 'flowers',
        'subcategory': 'bouquets',
        'emoji': '🌹',
        'is_active': True,
        'is_featured': True,
    },
    {
        'id': 12,
        'name': 'Mixed Spring Bouquet',
        'description': 'Colorful seasonal flowers arrangement',
        'price': 42.99,
        'product_type': 'flowers',
        'subcategory': 'bouquets',
        'emoji': '💐',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 13,
        'name': 'White Lily Bouquet',
        'description': 'Elegant white lilies for special occasions',
        'price': 48.99,
        'product_type': 'flowers',
        'subcategory': 'bouquets',
        'emoji': '🤍',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 14,
        'name': 'Single Sunflower',
        'description': 'Bright cheerful sunflower',
        'price': 8.99,
        'product_type': 'flowers',
        'subcategory': 'single',
        'emoji': '🌻',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 15,
        'name': 'Single Pink Rose',
        'description': 'Perfect pink rose stem',
        'price': 6.99,
        'product_type': 'flowers',
        'subcategory': 'single',
        'emoji': '🌸',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 16,
        'name': 'Tulip Bunch',
        'description': 'Fresh spring tulips in various colors',
        'price': 24.99,
        'product_type': 'flowers',
        'subcategory': 'seasonal',
        'emoji': '🌷',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 17,
        'name': 'Orchid Plant',
        'description': 'Exotic flowering orchid plant',
        'price': 38.99,
        'product_type': 'flowers',
        'subcategory': 'single',
        'emoji': '🌺',
        'is_active': True,
        'is_featured': False,
    },
    {
        'id': 18,
        'name': "Baby's Breath",
        'description': 'Delicate white flowers for arrangements',
        'price': 12.99,
        'product_type': 'flowers',
        'subcategory': 'single',
        'emoji': '🤍',
        'is_active': True,
        'is_featured': False,
    },
]

CONTACT_MESSAGES = []


@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')


@app.route('/style.css')
def serve_css():
    return send_from_directory('.', 'style.css')


@app.route('/note.js')
def serve_js():
    return send_from_directory('.', 'note.js')


@app.route('/api/health')
def health():
    return jsonify({'status': 'healthy', 'timestamp': datetime.utcnow().isoformat(), 'version': '1.0.0'})


@app.route('/api/products')
def list_products():
    product_type = request.args.get('type')
    subcategory = request.args.get('subcategory')
    featured = request.args.get('featured')
    search = request.args.get('search', '')

    items = [p for p in PRODUCTS if p['is_active']]
    if product_type:
        items = [p for p in items if p['product_type'] == product_type]
    if subcategory:
        items = [p for p in items if p['subcategory'] == subcategory]
    if featured:
        items = [p for p in items if p['is_featured']]
    if search:
        s = search.lower()
        items = [p for p in items if s in p['name'].lower() or s in p['description'].lower()]

    return jsonify({'products': items, 'count': len(items)})


@app.route('/api/contact', methods=['POST'])
def submit_contact():
    data = request.get_json(silent=True) or {}
    required = ['name', 'email', 'subject', 'message']
    for field in required:
        if not data.get(field):
            return jsonify({'message': f'{field} is required'}), 400

    msg = {
        'id': len(CONTACT_MESSAGES) + 1,
        'name': data['name'],
        'email': data['email'],
        'subject': data['subject'],
        'message': data['message'],
        'created_at': datetime.utcnow().isoformat(),
    }
    CONTACT_MESSAGES.append(msg)
    return jsonify({'message': 'Message sent successfully', 'contact_message': msg}), 201


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)), debug=True)


