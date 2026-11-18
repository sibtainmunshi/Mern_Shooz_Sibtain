import Container from "../../components/common/Container"
import SectionHeading from "../../components/common/SectionHeading"
import ProductListItem from "../../components/common/ProductListItem"
import { products } from "../../data/products"
import { saleColumns } from "../../data/homeData"

function SaleProducts() {
  // Turn each column of ids into a column of product objects
  const columns = saleColumns.map((ids) =>
    ids.map((id) => products.find((product) => product.id === id)).filter(Boolean),
  )

  return (
    <section className="py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Season's end sale"
          title="Huge discounts on last season's styles"
          subtitle="Himenaeos nascetur tristique consequat mus ad. Accumsan fringilla in laoreet id bibendum et."
        />

        <div className="mt-8 grid gap-x-[30px] md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {columns.map((column, index) => (
            <div key={index}>
              {column.map((product) => (
                <ProductListItem key={product.id} product={product} />
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default SaleProducts
