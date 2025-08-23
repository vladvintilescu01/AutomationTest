const request = require('supertest');
const app = require('../backend/app');

describe('POST /login', () => {
  it('should login successfully using correct mail and password', async () => {
    const res = await request(app)
      .post('/login')
      .send({ email: 'test@example.com', password: '123456' });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();    
  });

  it('should not login successfully using incorrect mail or password', async () => {
    const res = await request(app)
      .post('/login')
      .send({ email: 'test@example.com', password: '01234567' });

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/invalid/i);    
  });
});

describe('GET /items', () => {
  it('should return all items', async () => {
    const res = await request(app)
      .get('/items');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should not return all items if something is wrong', async () => {
    const res = await request(app)
      .get('/wrong-items');
    expect(res.statusCode).toBe(404);
  });
});

describe('POST /items', () => {
  it('should add successfully an item', async () => {
    const res = await request(app)
      .post('/items')
      .send({ name: 'Item 1' });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('Item 1');    
  });

  it('should not add successfully an item', async () => {
    const res = await request(app)
      .post('/wrong-items')
      .send({ name: 'Item 1' });

    expect(res.statusCode).toBe(404); 
  });
});

describe('PUT /items', () => {
  it('should update successfully an item', async () => {
    const addItem = await request(app)
      .post('/items')
      .send({ name: 'Item 2' });
    
    const id = addItem.body.id;
    const updatedItem = await request(app)
      .put(`/items/${id}`)
      .send({ name: 'Item 2 New'});

    expect(updatedItem.statusCode).toBe(200);
    expect(updatedItem.body.name).toBe('Item 2 New');    
  });

  it('should not update successfully an item', async () => {
    const addItem = await request(app)
      .post('/wrong-items')
      .send({ name: 'Item 2' });
    
    const id = addItem.body.id;
    const updatedItem = await request(app)
      .put(`/items/${id}`)
      .send({ name: 'Item 2 New'});

    expect(updatedItem.statusCode).toBe(404);
  });
});

describe('DELETE /items', () => {
  it('should delete successfully an item', async () => {
    const addItem = await request(app)
      .post('/items')
      .send({ name: 'Item 3' });
    
    const id = addItem.body.id;
    const deletedItem = await request(app)
      .delete(`/items/${id}`)

    expect(deletedItem.statusCode).toBe(204);
    const getAllItems = await request(app)
      .get('/items');
    const existsDeletedItem = getAllItems.body.some(item => item.id === id);
    expect(existsDeletedItem).toBe(false);    
  });

  it('should not delete successfully an item', async () => {
    const addItem = await request(app)
      .post('/items')
      .send({ name: 'Item 4' });
    
    const id = addItem.body.id;
    const deletedItem = await request(app)
      .delete(`/items/9999999`)

    expect(deletedItem.statusCode).toBe(204);
    const getAllItems = await request(app)
      .get('/items');
    const existsDeletedItem = getAllItems.body.some(item => item.id === id);
    expect(existsDeletedItem).toBe(true);    
  });
});
