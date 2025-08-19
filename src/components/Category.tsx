import arrow from '../assets/arrow-down.svg'
import '../style/categorie.css'

function Category() {
  return (
    <div className="category-container">
      <div className="category-header">
        <h2>All Categories</h2>
        <img src={arrow} className="category-arrow"/>
         <ul>
            <li>Cars</li>
            <li>Motorcycles</li>
            <li>Mobile Phones</li>
            <li>For Sale: Houses & Apartments</li>
            <li>Scooters</li>
            <li>Commercial & Other Vehicles</li>
            <li>For Rent: Houses & Apartments</li>
        </ul>
      </div>
      
       
      
    </div>
  )
}

export default Category
