
// Component Imports
import Setpassword from '@views/SetPassword'

// Server Action Imports
import { getServerMode } from '@core/utils/serverHelpers'

const SetPasswordPage = () => {
  // Vars
  const mode = getServerMode()

  return <Setpassword mode={mode} />
}

export default SetPasswordPage
