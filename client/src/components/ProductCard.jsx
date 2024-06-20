import { Card, Button } from "antd";
import '../css/Product.css';
//is it ok to do 2 things into one css?

const ProductCard = ({ text, handleClick, onList }) => {
    return (
        <Card
            style={{ margin: 4, width: 128, color: 'white', fontWeight: 'bold', backgroundColor: onList ? 'darkred' : 'darkblue'}}
            hoverable
            onClick={() => handleClick(text)}
        >
            
             <img src={this.product.imageUrl} alt={this.roduct.name} />
             <h3>{this.product.name}</h3>
             {/* <div>
                <Button type="primary" onClick={() => console.log('Analyzing product')}>
                    Product analysis
                </Button>
                <Button type="primary" onClick={() => console.log('Editing product')}>
                    Edit product
                </Button>
            </div> */}
            <div>
            <Button className="button-product-analysis" type="primary">
                Product analysis
            </Button>
            <Button className="button-edit-product">
                Edit product
            </Button>
            </div>
        </Card>
    )
}

// should I work here with this.product.name or with function in the input?

export default ProductCard