import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import PreviewPanel from './components/PreviewPanel';
import ConfigPanel from './components/ConfigPanel';
import './styles/variables.css';
import './App.css';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-wrapper">
        <Header />
        <main className="main-content">
          <PreviewPanel />
          <ConfigPanel />
        </main>
      </div>
    </div>
  );
}

export default App;
