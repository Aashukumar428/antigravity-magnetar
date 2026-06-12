import DashboardLayout from "../layouts/DashboardLayout";

function UnderDevelopmentPage({
  title,
  version,
  features
}) {

  return (
    <DashboardLayout>

      <div className="under-dev-page">

        <div className="under-dev-header">

          <h1>{title}</h1>

          <span className="dev-badge">
            UNDER DEVELOPMENT
          </span>

        </div>

        <p className="under-dev-description">
          This module is currently being developed and
          will be available in Version {version}.
        </p>

        <div className="roadmap-card">

          <h3>
            Planned Features
          </h3>

          <ul>
            {
              features.map(
                (feature) => (
                  <li key={feature}>
                    ✓ {feature}
                  </li>
                )
              )
            }
          </ul>

        </div>

        <div className="progress-card">

          <h3>
            Development Status
          </h3>

          <div className="progress-row">
            <span className="progress-label">
              🎨 UI Design
            </span>

            <span className="status-badge complete">
                COMPLETE
            </span>
            </div>

            <div className="progress-row">
            <span className="progress-label">
              🗄 Database Design
            </span>

            <span className="status-badge complete">
                COMPLETE
            </span>
            </div>

            <div className="progress-row">
            <span className="progress-label">
              ⚙️ Backend APIs
            </span>

            <span className="status-badge progress">
                IN PROGRESS
            </span>
            </div>

            <div className="progress-row">
            <span className="progress-label">
              🧪 Testing
            </span>

            <span className="status-badge pending">
                PENDING
            </span>
            </div>

            <div className="progress-row">
            <span className="progress-label">
              🚀 Release
            </span>

            <span className="status-badge pending">
                PENDING
            </span>
            </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default UnderDevelopmentPage;
