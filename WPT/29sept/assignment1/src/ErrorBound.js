import { Component } from "react";

class ErrorBound extends Component{

    constructor(props){
        super(props);
        this.state={
            Error : false,
        }
    }

    static getDerivedStateFromError(){
        return {Error : true};
    }

    render(){
        if(this.state.Error){
         return   <h1>Error occured</h1>
        }
        return this.props.children;
    }
}

export default ErrorBound;