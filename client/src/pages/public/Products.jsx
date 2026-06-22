import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Seo from '../../components/common/Seo.jsx';
import Container from '../../components/common/Container.jsx';
import Eyebrow from '../../components/common/Eyebrow.jsx';
import ProductGrid from '../../components/product/ProductGrid.jsx';
import { IconSearch, IconChevronDown } from '../../components/common/icons.jsx';
import { useProducts } from '../../services/queries.js';

const SCOPE = {
  men: { gender: 'Men', title: "Men's Collection", eyebrow: 'For Him' },
  women: { gender: 'Women', title: "Women's Collection", eyebrow: 'For Her' },
};

const SORTS = [
  { value: 'latest', label: 'Latest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

const CATEGORY_BY_SCOPE = {
  men: ["Men's Night Wear", "Men's Casual Wear"],
  women: ["Women's Night Wear", "Women's Casual Wear"],
};

export default function Products({ scope }) {
  const cfg = scope ? SCOPE[scope] : null;
  const [params] = useSearchParams();

  const [search, setSearch] = useState(params.get('search') || '');
  const [category, setCategory] = useState(params.get('category') || '');
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [sort, setSort] = useState('latest');
  const [inStock, setInStock] = useState(false);

  // Debounce the search box.
  const [debounced, setDebounced] = useState(search);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 250);
    return () => clearTimeout(t);
  }, [search]);

  // Reset category when scope changes.
  useEffect(() => {
    setCategory('');
    setSize('');
    setColor('');
  }, [scope]);

  const query = useMemo(() => {
    const q = {};
    if (cfg) q.gender = cfg.gender;
    if (category) q.category = category;
    if (debounced) q.search = debounced;
    if (size) q.size = size;
    if (color) q.color = color;
    if (sort) q.sort = sort;
    return q;
  }, [cfg, category, debounced, size, color, sort]);

  const { data: products, isLoading } = useProducts(query);

  // Filter options derived from the full result set.
  const sizes = useMemo(
    () => [...new Set((products || []).flatMap((p) => p.sizes))].sort(),
    [products]
  );
  const colors = useMemo(
    () => [...new Set((products || []).flatMap((p) => p.colors))].sort(),
    [products]
  );

  const visible = useMemo(() => {
    if (!products) return products;
    return inStock ? products.filter((p) => p.stockStatus === 'Active') : products;
  }, [products, inStock]);

  const categoryOptions = scope ? CATEGORY_BY_SCOPE[scope] : null;

  const title = cfg?.title || 'All Products';

  return (
    <>
      <Seo title={title} description={`Browse ${title.toLowerCase()} from SHONA GARMENTS.`} />

      <section className="border-b border-sand bg-soft-white py-12 md:py-16">
        <Container>
          <Eyebrow>{cfg?.eyebrow || 'The Collection'}</Eyebrow>
          <h1 className="mt-4 text-display-sm md:text-display-md">{title}</h1>
        </Container>
      </section>

      <section className="py-10 md:py-14">
        <Container>
          {/* Filter bar */}
          <div className="mb-10 flex flex-col gap-4 border-b border-sand pb-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <label className="relative flex w-full max-w-xs items-center">
              <IconSearch width={18} height={18} className="absolute left-0 text-taupe" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products"
                className="w-full border-b border-sand bg-transparent py-2 pl-7 text-sm placeholder:text-taupe focus:border-charcoal focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {/* Category (scoped pages only) */}
              {categoryOptions && (
                <FilterSelect
                  label="Category"
                  value={category}
                  onChange={setCategory}
                  options={[{ value: '', label: 'All' }, ...categoryOptions.map((c) => ({ value: c, label: c.replace(scope === 'men' ? "Men's " : "Women's ", '') }))]}
                />
              )}
              {sizes.length > 0 && (
                <FilterSelect
                  label="Size"
                  value={size}
                  onChange={setSize}
                  options={[{ value: '', label: 'All' }, ...sizes.map((s) => ({ value: s, label: s }))]}
                />
              )}
              {colors.length > 0 && (
                <FilterSelect
                  label="Color"
                  value={color}
                  onChange={setColor}
                  options={[{ value: '', label: 'All' }, ...colors.map((c) => ({ value: c, label: c }))]}
                />
              )}
              <label className="flex cursor-pointer items-center gap-2 text-[12px] uppercase tracking-wide text-taupe">
                <input
                  type="checkbox"
                  checked={inStock}
                  onChange={(e) => setInStock(e.target.checked)}
                  className="h-3.5 w-3.5 accent-bronze"
                />
                In stock
              </label>

              <FilterSelect
                label="Sort"
                value={sort}
                onChange={setSort}
                options={SORTS}
                noAll
              />
            </div>
          </div>

          {/* Count */}
          {!isLoading && (
            <p className="mb-6 text-[12px] uppercase tracking-wide text-taupe">
              {visible?.length || 0} {visible?.length === 1 ? 'piece' : 'pieces'}
            </p>
          )}

          <ProductGrid products={visible} loading={isLoading} />
        </Container>
      </section>
    </>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="relative inline-flex items-center gap-2 text-[12px] uppercase tracking-wide text-charcoal">
      <span className="text-taupe">{label}</span>
      <span className="relative inline-flex items-center">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none border-b border-sand bg-transparent py-1 pr-6 text-charcoal focus:border-charcoal focus:outline-none"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <IconChevronDown width={14} height={14} className="pointer-events-none absolute right-0 text-taupe" />
      </span>
    </label>
  );
}
