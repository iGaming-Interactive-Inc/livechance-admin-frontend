import { useTranslation } from 'react-i18next'

export const useMultiFactorAuthenticationController = () => {
  const { t } = useTranslation()

  return {
    t
  }
}
