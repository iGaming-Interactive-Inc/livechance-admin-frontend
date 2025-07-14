import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRoleDetails } from 'redux-thunk/thunk/admin'

export const useRolesDetailController = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { roleId: id } = useParams()
  const { roleDetail } = useSelector((state) => state.admins)
  const roleDetailLoading = useSelector((state) => state.loader.tableLoader)

  useEffect(() => {
    if (id) {
      dispatch(fetchRoleDetails(id))
    }
    // eslint-disable-next-line
  }, [id]);

  return {
    t,
    id,
    navigate,
    roleDetail,
    roleDetailLoading
  }
}
