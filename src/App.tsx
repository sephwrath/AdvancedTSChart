import { Chart } from "./chart/Chart";
import { sampleData } from "./data/sample-data";

function App() {

    return (
        <div>
            <h1>Ignition D3 Chart Prototype</h1>

            <Chart
                data={sampleData}
                width={800}
                height={400}
            />
        </div>
    );
}

export default App;