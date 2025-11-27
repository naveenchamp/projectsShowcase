import {Component} from 'react'
import Loader from 'react-loader-spinner'
import './App.css'

const categoriesList = [
  {id: 'ALL', displayText: 'All'},
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]

const apiStatusView = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  pending: 'PENDING',
}

class App extends Component {
  state = {
    projectsList: [],
    categorySelected: 'ALL',
    apiStatus: apiStatusView.initial,
  }

  componentDidMount() {
    this.getProjects()
  }

  getProjects = async () => {
    this.setState({apiStatus: apiStatusView.pending})
    const {categorySelected} = this.state
    const apiUrl = `https://apis.ccbp.in/ps/projects?category=${categorySelected}`

    const response = await fetch(apiUrl)
    if (response.ok) {
      const data = await response.json()
      const updatedList = data.projects.map(each => ({
        id: each.id,
        imageUrl: each.image_url,
        name: each.name,
      }))

      this.setState({
        projectsList: updatedList,
        apiStatus: apiStatusView.success,
      })
    } else {
      this.setState({apiStatus: apiStatusView.failure})
    }
  }

  onChangeCategory = event => {
    this.setState({categorySelected: event.target.value}, this.getProjects)
  }

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.getProjects}>
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {projectsList} = this.state

    return (
      <ul className="projects-container">
        {projectsList.map(project => (
          <li key={project.id} className="project-card">
            <img src={project.imageUrl} alt={project.name} />
            <p>{project.name}</p>
          </li>
        ))}
      </ul>
    )
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height={50} width={50} />
    </div>
  )

  renderContent = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusView.success:
        return this.renderSuccessView()
      case apiStatusView.failure:
        return this.renderFailureView()
      case apiStatusView.pending:
        return this.renderLoadingView()
      case apiStatusView.initial:
      default:
        return null
    }
  }

  render() {
    const {categorySelected} = this.state

    return (
      <div className="app-container">
        <nav className="navbar">
          <img
            src="https://assets.ccbp.in/frontend/react-js/projects-showcase/website-logo-img.png"
            alt="website logo"
            className="websitelogo"
          />
        </nav>

        <div className="content-section">
          <select
            value={categorySelected}
            onChange={this.onChangeCategory}
            className="select-input"
          >
            {categoriesList.map(each => (
              <option key={each.id} value={each.id}>
                {each.displayText}
              </option>
            ))}
          </select>

          {this.renderContent()}
        </div>
      </div>
    )
  }
}

export default App
