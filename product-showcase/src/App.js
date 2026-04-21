import './App.css';


function ProductCard(props){
  return(
    <div className="product-card">
      <img
      src={props.image}
      alt={props.name}/>
      <h3>{props.name}</h3>
      <p>{props.description}</p>
      <span className="price">${props.price}</span>
      <button onClick={()=> alert(`Added ${props.name} to cart!`)}>
        Add to Cart   
      </button>
    </div>
  )
}


function App(){


  return(
    <div className="App">
      <h1>Product Showcase</h1>
      
     <ProductCard
     name="Gaming Laptop Pro"
     description="High Performance  Laptop for Gaming"
     price={1299}
     image="/images/laptop.jpg"
     />

     <ProductCard
     name="SmartPhone Ultra"
     description="Latest SmartPhone with Amazing Camera"
     price={899}
     image="/images/mobile.jpg"
     />

     <ProductCard
     name="Wireless Headphones"
     description="Premium noise-cancelling headphones"
     price={199}
     image="/images/headphone.jpg"
     />
    </div>

  )
}

export default App;
