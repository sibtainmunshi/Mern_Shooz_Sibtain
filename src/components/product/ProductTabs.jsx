import { useState } from "react"
import { Link } from "react-router-dom"

const tabs = [
  { id: "description", label: "Description" },
  { id: "material", label: "Material" },
  { id: "reviews", label: "Reviews" },
]

// Left: Description / Material / Reviews tabs. Right: "Related products".
function ProductTabs({ product, related }) {
  const [activeTab, setActiveTab] = useState("description")

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_520px] lg:gap-12">
      <div>
        <div className="flex gap-8 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`-mb-px border-b-2 pb-3 text-[17px] transition ${
                activeTab === tab.id ? "border-black text-black" : "border-transparent text-dark hover:text-black"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6 leading-[1.7] text-dark">
          {activeTab === "description" && <p>{product.description}</p>}

          {activeTab === "material" && (
            <p>
              {product.materials.length > 0
                ? `Available materials: ${product.materials.join(", ")}.`
                : "Upper: premium leather and breathable textile. Lining: soft mesh. Sole: lightweight, durable rubber."}
            </p>
          )}

          {activeTab === "reviews" && (
            <p>There are no reviews yet. Be the first to review &ldquo;{product.title}&rdquo;.</p>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-black">Related products</h3>
          <div className="mt-5 grid grid-cols-2 gap-5">
            {related.map((item) => (
              <div key={item.id}>
                <Link to={`/product/${item.id}`} className="block aspect-square overflow-hidden bg-card">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </Link>
                <Link to={`/product/${item.id}`} className="mt-3 block text-lg text-black hover:text-primary">
                  {item.title}
                </Link>
                <p className="mt-1 text-dark">
                  ${item.price.toFixed(2)}
                  {item.oldPrice && (
                    <span className="ml-2 text-sm text-muted line-through">${item.oldPrice.toFixed(2)}</span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductTabs
