import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props){
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error){
    return { hasError: true, error }
  }

  componentDidCatch(error, info){
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught', error, info)
  }

  render(){
    if(this.state.hasError){
      return (
        <div className="p-6 bg-red-50 text-red-800 rounded-md">
          <h3 className="font-semibold">Se produjo un error al mostrar este componente</h3>
          <pre className="mt-2 text-sm">{String(this.state.error)}</pre>
        </div>
      )
    }

    return this.props.children
  }
}
