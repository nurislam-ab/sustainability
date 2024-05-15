import React , {Component} from "react";
import { Button } from 'antd';
import { HomeOutlined } from '@ant-design/icons';

const backURL = "/products";

class BackendError extends Component {

    handleClick() {
        window.location.replace(backURL)
    }

    render() {
        return(
            <div className="divError">
                <div id="error">
                    We did not get a response from the backend. <pre></pre>
                    Please check if the backend is running and continue.<pre></pre><br></br>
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

export default BackendError;