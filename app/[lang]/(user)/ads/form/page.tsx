'use client'

import { useState } from 'react'
import { useSearchParams, useRouter, useParams } from 'next/navigation'
import { X, ChevronRight, ChevronDown, Plus } from 'lucide-react'
import { categories } from '@/lib/categories'

export default function PostFormPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const params = useParams()
  const lang = params?.lang || "en"

  const categorySlug = searchParams.get('category')
  const subcategorySlug = searchParams.get('subcategory')

  const category = categories.find((c) => c.slug === categorySlug)
  const subcategory = category?.subcategories.find((s) => s.slug === subcategorySlug)

  const [images, setImages] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)

  // Field toggles
  const [taxType, setTaxType] = useState('Tax Paper')
  const [condition, setCondition] = useState('Used')
  const [transmission, setTransmission] = useState('Auto')
  const [discountType, setDiscountType] = useState('%')

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    discount: '',
    location: '',
    contactName: 'Thouch Sayi',
    phone: '0963724595',
    email: '',
    brand: '',
    model: '',
    year: '',
    bodyType: '',
    engineType: '',
    color: '',
  })

  // ✅ Image upload
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])

    if (images.length + files.length > 8) {
      alert('Max 8 images')
      return
    }

    const newImages = [...images, ...files]
    setImages(newImages)

    const newPreviews = files.map((file) => URL.createObjectURL(file))
    setPreviews((prev) => [...prev, ...newPreviews])
  }

  const removeImage = (index: number) => {
    URL.revokeObjectURL(previews[index])
    setImages((prev) => prev.filter((_, i) => i !== index))
    setPreviews((prev) => prev.filter((_, i) => i !== index))
  }

  // ✅ Fake submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    await new Promise((res) => setTimeout(res, 1500))
    setSubmitting(false)
    router.push(`/${lang}/profile`)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const isCarsCategory = category?.slug === 'cars-and-vehicles' || category?.name?.includes('Cars')

  const InputLabel = ({ label, required }: { label: string, required?: boolean }) => (
    <label className="block text-sm text-gray-700 mb-1.5">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
  )

  const SelectWrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="relative">
      {children}
      <ChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" size={16} />
    </div>
  )

  return (
    <div className="min-h-screen bg-[#f8f9fc] py-8 pb-32 font-sans text-gray-800">
      <div className="max-w-[800px] mx-auto bg-white rounded-md shadow-sm border border-gray-100 p-8 relative z-10">
        
        {/* Header & Breadcrumbs */}
        <div className="flex justify-between items-end border-b border-gray-100 pb-4 mb-8">
          <div>
            <h1 className="text-[26px] font-semibold text-gray-900 mb-4">Post an Ad</h1>
            <div className="flex items-center gap-2 text-[13px] text-gray-500">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-gray-200 text-gray-600 font-medium">1</span>
              <span>Choose a category</span>
              <ChevronRight size={14} className="text-gray-300 mx-1" />
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-gray-200 text-gray-600 font-medium">2</span>
              <span className="text-gray-800 font-medium">Fill Information</span>
            </div>
          </div>
          <button type="button" onClick={() => window.location.reload()} className="text-[#00a0e9] font-medium text-sm hover:underline mb-1">
            Reset
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">

          {/* Photos Section */}
          <section>
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-[17px] font-semibold text-gray-800">Photos</h2>
              <span className="text-gray-500 text-[13px]">Max: {previews.length} / 8</span>
            </div>

            <div className="border border-gray-300 border-dashed rounded-[4px] py-14 px-10 bg-[#fafafa] hover:bg-gray-50 transition-colors text-center relative group">
              <input 
                type="file" 
                multiple 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                onChange={handleImageSelect} 
                accept="image/*" 
              />
              <div className="flex flex-col items-center justify-center pointer-events-none">
                <div className="w-20 h-20 mb-3 text-[#00a0e9]">
                  {/* Matching twin image icon design */}
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[60px] h-[60px] mx-auto">
                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                  </svg>
                </div>
                <p className="text-gray-600 text-[15px] mb-1">
                  Drag & Drop you photo here, or <span className="text-[#00a0e9] hover:underline cursor-pointer">Click to Browse</span>
                </p>
                <p className="text-gray-400 text-[13px] mt-2">
                  Supports: jpg,png,gif,jpeg,heic,heif,dng,webp
                </p>
              </div>
            </div>

            {previews.length > 0 && (
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mt-4">
                {previews.map((src, i) => (
                  <div key={i} className="relative aspect-square rounded overflow-hidden border border-gray-200">
                    <img src={src} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 bg-white/90 hover:bg-white text-red-500 rounded-full p-1 shadow-sm"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Post Details Section */}
          <section>
            <h2 className="text-[17px] font-semibold text-gray-800 mb-5 border-b border-gray-100 pb-3">Post Details</h2>
            <div className="space-y-6">
              
              <div>
                <InputLabel label="Title" required />
                <input name="title" onChange={handleChange} required className="w-full border border-gray-300 rounded-[3px] p-2.5 outline-none focus:border-[#00a0e9] focus:ring-[0.5px] focus:ring-[#00a0e9] transition-all" />
              </div>

              <div>
                <InputLabel label="Choose a category" required />
                <div className="border border-gray-300 border-dashed rounded-[3px] p-2.5 flex items-center justify-between text-[14px]">
                  <span className="text-gray-700 pl-2">
                    {category?.name || 'Category'} <span className="text-gray-400 mx-1">&gt;</span> {subcategory?.name || 'Subcategory'}
                  </span>
                  <button 
                    type="button" 
                    onClick={() => router.push(`/${lang}/ads`)} 
                    className="bg-[#00a0e9] hover:bg-[#0082be] text-white px-4 py-1.5 rounded-[3px] text-[13px] font-medium transition-colors"
                  >
                    Change
                  </button>
                </div>
              </div>

              {isCarsCategory && (
                <>
                  <div>
                    <InputLabel label="Brand" required />
                    <SelectWrapper>
                      <select name="brand" onChange={handleChange} required className="w-full border border-gray-300 bg-[#f8f9fa] focus:bg-white rounded-[3px] p-2.5 appearance-none outline-none focus:border-[#00a0e9] transition-all text-gray-700 text-[14px]">
                        <option value=""></option>
                        {subcategory?.brands?.map(brand => (
                          <option key={brand.slug} value={brand.name}>{brand.name}</option>
                        ))}
                      </select>
                    </SelectWrapper>
                  </div>

                  <div>
                    <InputLabel label="Model" />
                    <SelectWrapper>
                      <select name="model" onChange={handleChange} className="w-full border border-gray-300 bg-[#f8f9fa] focus:bg-white rounded-[3px] p-2.5 appearance-none outline-none focus:border-[#00a0e9] transition-all text-gray-700 text-[14px]">
                        <option value=""></option>
                        {subcategory?.Model?.map(model => (
                          <option key={model.slug} value={model.name}>{model.name}</option>
                        ))}
                      </select>
                    </SelectWrapper>
                  </div>

                  <div>
                    <InputLabel label="Year" required />
                    <SelectWrapper>
                      <select name="year" onChange={handleChange} required className="w-full border border-gray-300 bg-white rounded-[3px] p-2.5 appearance-none outline-none focus:border-[#00a0e9] transition-all text-gray-700 text-[14px]">
                        <option value=""></option>
                        <option value="2024">2024</option>
                        <option value="2023">2023</option>
                        <option value="2022">2022</option>
                        <option value="2021">2021</option>
                        <option value="2020">2020</option>
                      </select>
                    </SelectWrapper>
                  </div>

                  <div>
                    <InputLabel label="Tax Type" required />
                    <div className="flex gap-4">
                      <button 
                        type="button" 
                        onClick={() => setTaxType('Tax Paper')}
                        className={`flex-1 py-2.5 rounded-[3px] outline-none text-[14px] transition-colors border ${taxType === 'Tax Paper' ? 'border-[#00a0e9] text-[#00a0e9] bg-white' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                      >
                        Tax Paper
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setTaxType('Plate Number')}
                        className={`flex-1 py-2.5 rounded-[3px] outline-none text-[14px] transition-colors border ${taxType === 'Plate Number' ? 'border-[#00a0e9] text-[#00a0e9] bg-white' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                      >
                        Plate Number
                      </button>
                    </div>
                  </div>

                  <div>
                    <InputLabel label="Condition" required />
                    <div className="flex gap-4">
                      <button 
                        type="button" 
                        onClick={() => setCondition('Used')}
                        className={`flex-1 py-2.5 rounded-[3px] outline-none text-[14px] transition-colors border ${condition === 'Used' ? 'border-[#00a0e9] text-[#00a0e9] bg-white' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                      >
                        Used
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setCondition('New')}
                        className={`flex-1 py-2.5 rounded-[3px] outline-none text-[14px] transition-colors border ${condition === 'New' ? 'border-[#00a0e9] text-[#00a0e9] bg-white' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                      >
                        New
                      </button>
                    </div>
                  </div>

                  <div>
                    <InputLabel label="Body Type" />
                    <SelectWrapper>
                      <select name="bodyType" onChange={handleChange} className="w-full border border-gray-300 bg-white rounded-[3px] p-2.5 appearance-none outline-none focus:border-[#00a0e9] transition-all text-gray-700 text-[14px]">
                        <option value=""></option>
                        <option value="SUV">SUV</option>
                        <option value="Sedan">Sedan</option>
                        <option value="Pickup">Pickup</option>
                      </select>
                    </SelectWrapper>
                  </div>

                  <div>
                    <InputLabel label="Engine Type" />
                    <SelectWrapper>
                      <select name="engineType" onChange={handleChange} className="w-full border border-gray-300 bg-white rounded-[3px] p-2.5 appearance-none outline-none focus:border-[#00a0e9] transition-all text-gray-700 text-[14px]">
                        <option value=""></option>
                        <option value="V6">V6</option>
                        <option value="V8">V8</option>
                        <option value="4 Cylinder">4 Cylinder</option>
                      </select>
                    </SelectWrapper>
                  </div>

                  <div>
                    <InputLabel label="Transmission" />
                    <div className="flex gap-4">
                      <button 
                        type="button" 
                        onClick={() => setTransmission('Auto')}
                        className={`flex-1 py-2.5 rounded-[3px] outline-none text-[14px] transition-colors border ${transmission === 'Auto' ? 'border-[#00a0e9] text-[#00a0e9] bg-white' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                      >
                        Auto
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setTransmission('Manual')}
                        className={`flex-1 py-2.5 rounded-[3px] outline-none text-[14px] transition-colors border ${transmission === 'Manual' ? 'border-[#00a0e9] text-[#00a0e9] bg-white' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                      >
                        Manual
                      </button>
                    </div>
                  </div>

                  <div>
                    <InputLabel label="Color" required />
                    <SelectWrapper>
                      <select name="color" onChange={handleChange} required className="w-full border border-gray-300 bg-white rounded-[3px] p-2.5 appearance-none outline-none focus:border-[#00a0e9] transition-all text-gray-700 text-[14px]">
                        <option value=""></option>
                        <option value="Black">Black</option>
                        <option value="White">White</option>
                        <option value="Silver">Silver</option>
                      </select>
                    </SelectWrapper>
                  </div>
                </>
              )}

              <div>
                <InputLabel label="Discount" />
                <div className="flex border border-gray-300 rounded-[3px] overflow-hidden">
                  <input name="discount" type="number" onChange={handleChange} className="flex-1 p-2.5 outline-none text-gray-700 w-full text-[14px]" />
                  <div className="flex border-l border-gray-300 items-stretch bg-[#f4f4f4]">
                    <button 
                      type="button" 
                      onClick={() => setDiscountType('%')} 
                      className={`px-4 text-[14px] font-medium border-r border-gray-300 transition-colors ${discountType === '%' ? 'bg-white text-gray-800' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                      %
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setDiscountType('$')} 
                      className={`px-4 text-[14px] font-medium transition-colors ${discountType === '$' ? 'bg-white text-gray-800' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                      $
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <InputLabel label="Price" required />
                <div className="relative border border-gray-300 rounded-[3px] flex items-center bg-white overflow-hidden">
                  <span className="pl-4 pr-1 text-gray-700 font-medium text-[15px]">$</span>
                  <input name="price" type="number" onChange={handleChange} required className="w-full p-2.5 outline-none text-gray-700 text-[14px]" />
                </div>
              </div>

            </div>
          </section>

          {/* Contact Section */}
          <section className="mt-12">
            <h2 className="text-[17px] font-semibold text-gray-800 mb-5 border-b border-gray-100 pb-3">Contact</h2>
            <div className="space-y-6">
              
              <div>
                <InputLabel label="Name" required />
                <input name="contactName" value={formData.contactName} onChange={handleChange} required className="w-full border border-gray-300 rounded-[3px] p-2.5 outline-none focus:border-[#00a0e9] focus:ring-[0.5px] focus:ring-[#00a0e9] transition-all text-[14px]" />
              </div>

              <div>
                <InputLabel label="Phone Number" required />
                <div className="flex gap-2 items-stretch">
                  <input name="phone" value={formData.phone} onChange={handleChange} required className="flex-1 border border-gray-300 rounded-[3px] p-2.5 outline-none focus:border-[#00a0e9] focus:ring-[0.5px] focus:ring-[#00a0e9] transition-all text-gray-700 text-[14px]" />
                  <button type="button" className="bg-[#00a0e9] hover:bg-[#0082be] text-white w-10 flex items-center justify-center rounded-[3px] text-lg flex-none transition-colors">
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              <div>
                <InputLabel label="Email" />
                <input name="email" value={formData.email} onChange={handleChange} className="w-full border border-gray-300 rounded-[3px] p-2.5 outline-none focus:border-[#00a0e9] focus:ring-[0.5px] focus:ring-[#00a0e9] transition-all text-[14px]" />
              </div>

            </div>
          </section>

          {/* Submit Action */}
          <div className="pt-2">
            <p className="text-[12px] text-gray-500 mb-6">
              By continuing, you agree to our <a href="#" className="text-[#00a0e9] hover:underline">Posting Rule</a> and <a href="#" className="text-[#00a0e9] hover:underline">Privacy Policy</a> Terms of Use
            </p>
            <button 
              type="submit" 
              disabled={submitting}
              className="w-full bg-[#f68b1e] hover:bg-[#f27a00] text-white font-bold py-3 rounded text-[16px] transition-colors flex justify-center items-center h-12"
            >
              {submitting ? 'Submitting...' : 'Submit'}
            </button>
          </div>

        </form>
      </div>

    </div>
  )
}