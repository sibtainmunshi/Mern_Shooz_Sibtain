import PageBanner from "../components/common/PageBanner"

function Shop() {
  return (
    <>
      <PageBanner
        title="Products"
        image="/images/banners/shop-banner.webp"
        crumbs={[{ label: "Products" }]}
      />
    </>
  )
}

export default Shop
