// 编写账单列表相关的store
import { createSlice } from "@reduxjs/toolkit";
import axios from "axios"

const billStore = createSlice({
  name: 'bill',
  // 初始化状态
  initialState: {
    billList: []
  },
  reducers: {
    // 同步修改方法
    setBillList(state, action) {
      state.billList = action.payload
      // console.log('看看action里面有什么', action);
    },
    addBill(state, action) {
      state.billList.push(action.payload)
    }
  }
})

// 解构actionCreator，给异步用
const { setBillList, addBill } = billStore.actions

// 编写异步请求，触发同步reducer
const getBillList = () => {
  return async (dispatch) => {
    const res = await axios.get("http://localhost:8888/ka")
    // console.log('获得json-server的模拟数据, 异步请求得到的数据: ', res);
    dispatch(setBillList(res.data)) // res.data赋值给setbillList的payload
  }
}

const addBillList = (data) => {
  return async (dispatch) => {
    const res = await axios.post('http://localhost:8888/ka', data)
    dispatch(addBill(res.data))
  }
}

export { getBillList, addBillList }

// 导出reducer
const reducer = billStore.reducer
export default reducer