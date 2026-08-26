# StockProductsEz

REST API ຈັດການສິນຄ້າໃນສາງ (CRUD) ຂຽນດ້ວຍ TypeScript ແລະ PostgreSQL

## ຄຸນສົມບັດ

- CRUD ຄົບ — ເພີ່ມ / ອ່ານ / ແກ້ໄຂ / ລຶບ ສິນຄ້າ
- ໃຊ້ parameterized query (`$1, $2`) ປ້ອງກັນ SQL Injection
- ກວດຂໍ້ມູນກ່ອນບັນທຶກ ແລະ ສົ່ງ HTTP status code ຖືກຕ້ອງ (200 / 201 / 400 / 404 / 500)


## ເຕັກໂນໂລຊີ

`Node.js` `Express` `TypeScript` `PostgreSQL` `pg`

## API

| Method | Endpoint | ໜ້າທີ່ |
|---|---|---|
| `GET` | `/api/products` | ດຶງລາຍການສິນຄ້າທັງໝົດ |
| `POST` | `/api/products` | ເພີ່ມສິນຄ້າໃໝ່ |
| `PUT` | `/api/products/:id` | ແກ້ໄຂສິນຄ້າ |
| `DELETE` | `/api/products/:id` | ລຶບສິນຄ້າ |

## ວິທີຕິດຕັ້ງ

​```bash
npm install
​```

ສ້າງໄຟລ໌ `.env`:

​```env
DB_USER=postgres
DB_HOST=localhost
DB_DATABASE=StockProducts
DB_PASSWORD=your_password
DB_PORT=5432
​```

ສ້າງຕາຕະລາງໃນ PostgreSQL:

​```sql
CREATE TABLE products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  sku         VARCHAR(50)   NOT NULL UNIQUE,
  description TEXT,
  price       NUMERIC(10,2) DEFAULT 0,
  quantity    INTEGER       DEFAULT 0
);
​```

ຣັນ server:

​```bash
npx ts-node src/index.ts
​```

Server ຈະຢູ່ທີ່ `http://localhost:3000`

## ໂຄງສ້າງ

​```
src/index.ts               ຈຸດເລີ່ມຕົ້ນ server
src/config/database.ts     ຕັ້ງຄ່າ PostgreSQL pool
src/routes/productRoute.ts  ທຸກ endpoint ຂອງສິນຄ້າ
​```

## ສິ່ງທີ່ໄດ້ຮຽນຮູ້

ອອກແບບ REST API ໃຫ້ຖືກຫຼັກ, ໃຊ້ connection pooling ກັບ PostgreSQL, ຂຽນ query ທີ່ປອດໄພຈາກ SQL Injection ແລະ ຈັດການ error ຢ່າງເປັນລະບົບ
