import React , {Component} from "react";
import "./Error.css";
import { Button } from 'antd';
import { HomeOutlined } from '@ant-design/icons';

const backURL = "/products";

class ErrorTreating extends Component {

    handleClick() {
        window.location.replace(backURL)
    }

    render() {
        return(
            <div className="divError">
                <div id="error">
                Please type in a correct URL. <pre></pre>
                This could be "/products/id" oder "....". <pre></pre>
                If you typed in this correctly, the id does not exist. Try again :)<pre></pre><br></br>
                    <Button
                        icon={<HomeOutlined />}
                        size = "large"
                        onClick={() => this.handleClick()}
                        type  = "primary" >
                            Home
                        </Button>
                </div>
            </div>
        );
    }
}

export default ErrorTreating;