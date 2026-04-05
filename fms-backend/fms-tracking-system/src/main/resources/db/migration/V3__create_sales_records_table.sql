CREATE TABLE sales_records (
    id            BIGSERIAL PRIMARY KEY,
    product_id    BIGINT         NOT NULL REFERENCES products(id),
    user_id       BIGINT         NOT NULL REFERENCES users(id),
    quantity_sold NUMERIC(10, 2) NOT NULL,
    unit_price    NUMERIC(10, 2) NOT NULL,
    total_amount  NUMERIC(12, 2) NOT NULL,
    sale_date     TIMESTAMP      NOT NULL DEFAULT NOW(),
    notes         TEXT
);

CREATE INDEX idx_sales_product ON sales_records(product_id);
CREATE INDEX idx_sales_user    ON sales_records(user_id);
CREATE INDEX idx_sales_date    ON sales_records(sale_date);
