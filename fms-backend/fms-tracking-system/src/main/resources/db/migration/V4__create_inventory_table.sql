CREATE TABLE inventory (
    id             BIGSERIAL PRIMARY KEY,
    product_id     BIGINT         NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity       NUMERIC(10, 2) NOT NULL DEFAULT 0,
    reorder_level  NUMERIC(10, 2) NOT NULL DEFAULT 10,
    last_restocked TIMESTAMP,
    updated_at     TIMESTAMP      NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_inventory_product UNIQUE (product_id)
);

CREATE INDEX idx_inventory_product ON inventory(product_id);

