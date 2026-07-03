import { Component } from 'react'

/**
 * Catches errors from useGLTF (e.g. missing /models/pastelworld.glb)
 * and renders a friendly placeholder instead of crashing the app.
 */
export default class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    this.props.onError?.()
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}
