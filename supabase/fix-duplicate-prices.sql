-- Hapus harga duplikat, sisakan satu per (type_id, day_type).
delete from price_rules a
using price_rules b
where a.type_id = b.type_id
  and a.day_type = b.day_type
  and a.ctid > b.ctid;
