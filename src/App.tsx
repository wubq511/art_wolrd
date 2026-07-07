import data from './data/periods.json';

function App() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <h1 className="text-3xl font-serif text-white">
        世界艺术地球仪 — {data.periods.length} 个时期
      </h1>
    </div>
  );
}

export default App;
