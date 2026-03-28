import React from "react";
import './Login.css';


class Login extends React.Component{

    render(){
        return(
            <>
                <div className="container mt-5">
                    <div className="=row justify-content-center">
                        <div className="col-md-6 col-lg-4">
                            <div className="card">
                                <div className="card-hearder text-center">
                                    <h2>Login</h2>
                                </div>
                                <div className="card-body">
                                    <form>

                                        <div className="mb-3">
                                            <label>Email</label>
                                            <input type="email" 
                                            className="form-control"
                                            id="exampleInputEmail1
                                            aria-describedby=emailHelp">
                                            </input>
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="exampleInputPassword1"
                                            className="Form-label">senha</label>
                                            <input type="password" 
                                            className="form-control"
                                            id="exampleInputPassword1">
                                            </input>
                                        </div>
                                        <div>
                                            <button type="submit" 
                                            className="btn btn-primary">Login</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </>
        )
       
    }

}

export default Login;
