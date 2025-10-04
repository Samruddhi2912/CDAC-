import './App.css';
import Counter1 from './Counter1';
import Counter2 from './Counter2';
import ErrorBound from './ErrorBound';
import FetchData from './FetchData';
import PassGen from './PassGen';
import UseRef from './UseRef';
import Form from './html_form'

function App() {
  return (
   <>
   {/* <Counter></Counter> */}
   {/* <DataPrint></DataPrint> */}
   {/* <UseRef/> */}
   {/* <FetchData/> */}
   {/* <PassGen/> */}
   {/* <Form></Form> */}
   <ErrorBound>
    <Counter1></Counter1>
   </ErrorBound>
   <Counter2></Counter2>
   </>
  );
}

export default App;
