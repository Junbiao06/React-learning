import { Button } from "antd-mobile"
import { useEffect } from "react"
import { Outlet } from "react-router-dom"
import { useDispatch } from "react-redux"
import { fetchBillList } from "@/store/modules/billStore"

const Layout = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchBillList())
  }, [dispatch])
  return <div>
    <Outlet />
    我是layout
    <Button color="primary">测试全局</Button>
    <div>
      {/* <div className="puple"> */}
      <Button color="primary">测试局部</Button>
    </div>
  </div>
}

export default Layout