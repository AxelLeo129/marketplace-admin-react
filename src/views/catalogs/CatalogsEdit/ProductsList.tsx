import { useState, useEffect } from 'react'
import Button from '@/components/ui/Button'
import Select from '@/components/ui/Select'
import { HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi'
import { apiGetProducts } from '@/services/ProductsService'
import { updateCatalog, unassignProductsFromCatalog } from './store/catalogEditSlice'
import { apiAssingProductsToCatalog } from '@/services/CatalogsService'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import { get } from 'lodash'

type Product = {
    _id: string
    name: string
    price: number
    thumbnail?: string
    category?: string
}

type ProductsListProps = {
    catalogId: string
    storeId: string
    initialProducts: Product[]
    onProductsChange: () => void
}

type ProductOption = {
    value: string
    label: string
    product: Product
}

const ProductsList = ({ catalogId, storeId, initialProducts, onProductsChange }: ProductsListProps) => {
    const [products, setProducts] = useState<Product[]>(initialProducts || [])
    const [availableProducts, setAvailableProducts] = useState<Product[]>([])
    const [selectedProduct, setSelectedProduct] = useState<ProductOption | null>(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        fetchAvailableProducts()
    }, [])

    useEffect(() => {
        setProducts(initialProducts || [])
    }, [initialProducts])

    const fetchAvailableProducts = async () => {
        try {
            const response = await apiGetProducts({})
            setAvailableProducts(get(response, 'data.result.items') || [])
        } catch (error) {
            console.error('Error fetching products:', error)
        }
    }

    const handleAddProduct = async () => {
        if (!selectedProduct) return

        const isAlreadyAdded = products.some(p => p._id === selectedProduct.value)
        if (isAlreadyAdded) {
            toast.push(
                <Notification
                    title="Producto ya agregado"
                    type="warning"
                    duration={2500}
                >
                    Este producto ya está en el catálogo
                </Notification>,
                { placement: 'top-center' }
            )
            return
        }

        setLoading(true)
        
        try {
            await apiAssingProductsToCatalog(catalogId, storeId, {
                products: [selectedProduct.value]
            })
            
            const newProducts = [...products, selectedProduct.product]
            setProducts(newProducts)
            setSelectedProduct(null)
            onProductsChange()
            
            toast.push(
                <Notification
                    title="Producto agregado"
                    type="success"
                    duration={2500}
                >
                    Producto agregado al catálogo exitosamente
                </Notification>,
                { placement: 'top-center' }
            )
        } catch (error) {
            toast.push(
                <Notification
                    title="Error al agregar producto"
                    type="danger"
                    duration={2500}
                >
                    {get(error, 'response.data.message', get(error, 'message', 'Error desconocido'))}
                </Notification>,
                { placement: 'top-center' }
            )
        } finally {
            setLoading(false)
        }
    }

    const handleRemoveProduct = async (productId: string) => {
        setLoading(true)
        
        try {
            await unassignProductsFromCatalog(catalogId, storeId, {
                products: [productId]
            })
            
            const updatedProducts = products.filter(p => p._id !== productId)
            setProducts(updatedProducts)
            onProductsChange()
            
            toast.push(
                <Notification
                    title="Producto eliminado"
                    type="success"
                    duration={2500}
                >
                    Producto eliminado del catálogo exitosamente
                </Notification>,
                { placement: 'top-center' }
            )
        } catch (error) {
            toast.push(
                <Notification
                    title="Error al eliminar producto"
                    type="danger"
                    duration={2500}
                >
                    {get(error, 'message', 'Error desconocido')}
                </Notification>,
                { placement: 'top-center' }
            )
        } finally {
            setLoading(false)
        }
    }

    const productOptions: ProductOption[] = availableProducts.map(product => ({
        value: product._id,
        label: product.name,
        product
    }))

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(price)
    }

    const CustomOption = ({ data }: { data: ProductOption }) => {
        const { product } = data
        return (
            <div className="flex items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                {product.thumbnail && (
                    <img 
                        src={product.thumbnail} 
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-md mr-3"
                    />
                )}
                <div className="flex-1">
                    <div className="font-medium text-gray-900 dark:text-gray-100">
                        {product.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                        {formatPrice(product.price)}
                        {product.category && (
                            <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-sm">
                                {product.category}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xs border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
                    Agregar Productos
                </h3>
                
                <div className="flex gap-3">
                    <div className="flex-1">
                        <Select<ProductOption>
                            placeholder="Selecciona un producto..."
                            value={selectedProduct}
                            onChange={(option: ProductOption | null) => setSelectedProduct(option)}
                            options={productOptions}
                            components={{
                                Option: (props: any) => {
                                    const { data, innerRef, innerProps } = props
                                    return (
                                        <div ref={innerRef} {...innerProps} className="cursor-pointer">
                                            <CustomOption data={data} />
                                        </div>
                                    )
                                }
                            }}
                            formatOptionLabel={(option: ProductOption) => (
                                <CustomOption data={option} />
                            )}
                            isSearchable
                            maxMenuHeight={300}
                        />
                    </div>
                    <Button
                        variant="solid"
                        size="sm"
                        icon={<HiOutlinePlus />}
                        onClick={handleAddProduct}
                        disabled={!selectedProduct || loading}
                        loading={loading}
                    >
                        Agregar
                    </Button>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xs border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
                    Productos en el Catálogo ({products.length})
                </h3>
                
                {products.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        No hay productos agregados al catálogo
                    </div>
                ) : (
                    <div className="space-y-3">
                        {products.map((product) => (
                            <div 
                                key={product._id} 
                                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                                <div className="flex items-center space-x-4">
                                    {product.thumbnail && (
                                        <img 
                                            src={product.thumbnail} 
                                            alt={product.name}
                                            className="w-16 h-16 object-cover rounded-md"
                                        />
                                    )}
                                    <div>
                                        <h4 className="font-medium text-gray-900 dark:text-gray-100">
                                            {product.name}
                                        </h4>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {formatPrice(product.price)}
                                        </p>
                                        {product.category && (
                                            <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-sm">
                                                {product.category}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <Button
                                    variant="plain"
                                    size="sm"
                                    icon={<HiOutlineTrash />}
                                    onClick={() => handleRemoveProduct(product._id)}
                                    disabled={loading}
                                    className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                                >
                                    Eliminar
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ProductsList

