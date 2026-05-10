import Scene from './components/Scene.jsx'
import Sidebar from './components/Sidebar.jsx'
import PriceBar from './components/PriceBar.jsx'
import { useConfigStore } from './store'

export default function App() {
  const viewMode = useConfigStore((s) => s.viewMode)
  const timeOfDay = useConfigStore((s) => s.timeOfDay)

  return (
    <div className={'app ' + (timeOfDay === 'night' ? 'is-night' : 'is-day')}>
      <div className="canvas-wrap">
        <Scene />
        <div className="brand">MODULAR · STUDIO</div>
        {viewMode === 'walk' && (
          <div className="walk-hint">
            <strong>Click</strong> to look around &nbsp;·&nbsp;
            <strong>WASD</strong> to move &nbsp;·&nbsp;
            <strong>Shift</strong> to run &nbsp;·&nbsp;
            <strong>Esc</strong> to exit
          </div>
        )}
      </div>
      <Sidebar />
      <PriceBar />
    </div>
  )
}
