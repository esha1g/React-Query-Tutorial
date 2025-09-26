import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Home from './pages/Home';
import SuperHeroes from './pages/SuperHeroes';
import {RQSuperHeroes} from './pages/RQSuperHeroes';
import Navbar from './Navbar';
import {QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import CustomQueryPage from './pages/CustomQueryPage';
import {ParallelQuery} from './pages/ParallelQuery';
import DynamicParallelQuery from './pages/DynamicParallelQuery';
import DependentQueryPage from './pages/DependentQueryPage';
import InitialQueryDataPage from './pages/InitialQueryDataPage';
import PaginatedQuery from './pages/paginatedQuery';
import InfiniteQueryPage from './pages/InfiniteQueryPage';

const queryClient = new QueryClient();

function App() {
  return (
    <div className="App">
      <QueryClientProvider client={queryClient}>
        <Router>
          <Navbar/>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/super-hero" element={<SuperHeroes/>}/>
            <Route path="/rq-super-hero" element={<RQSuperHeroes/>}/>
            {/* <Route path="/rq-super-hero/:heroId" element={<CustomQueryPage/>}/> */}
            <Route path="/rq-super-hero/:heroId" element={<InitialQueryDataPage/>}/>
            <Route path="/parallel-query" element={<ParallelQuery/>}/>
            <Route path="/dynamic-parallel-query" element={<DynamicParallelQuery heroIds={[1,3]}/>}/>
            <Route path="/dependent-query" element={<DependentQueryPage email="vishwas@example.com"/>}/>
            <Route path="/paginated-query" element={<PaginatedQuery/>}/>
            <Route path="/infinite-query" element={<InfiniteQueryPage/>}/>
          </Routes>
        </Router>
        <ReactQueryDevtools initialIsOpen={false} position='bottom-right'/>
      </QueryClientProvider>
    </div>
  );
}

export default App;
