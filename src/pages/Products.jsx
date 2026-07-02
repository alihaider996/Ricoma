import Navbar from "../Commpnents/Navbar";
import Footer from "../Commpnents/Footer";
import Product from "../Commpnents/Product";

import support from "../assets/support.png";
import factory from "../assets/factory.png";
import quality from "../assets/quality.png";

function Products() {
    return (
        <div>
            <Navbar />

            <Product />

            <Footer />
        </div>
    );
}

export default Products;