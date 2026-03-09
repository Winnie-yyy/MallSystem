import React, { useState } from "react";
import  pcaa  from "china-area-data";
import "./address.css";

export default function Address() {

  const [form,setForm] = useState({
    name:"",
    phone:"",
    province:"",
    city:"",
    district:"",
    detail:"",
    is_default:false
  })

  const [addresses,setAddresses] = useState([])

  const provinces = pcaa["86"]
  const cities = form.province ? pcaa[form.province] : {}
  const districts = form.city ? pcaa[form.city] : {}

  const handleChange=(e)=>{
    const {name,value,type,checked}=e.target
    setForm({
      ...form,
      [name]: type==="checkbox"?checked:value
    })
  }

  const handleProvince=(e)=>{
    const value=e.target.value
    setForm({
      ...form,
      province:value,
      city:"",
      district:""
    })
  }

  const handleCity=(e)=>{
    const value=e.target.value
    setForm({
      ...form,
      city:value,
      district:""
    })
  }

  const handleDistrict=(e)=>{
    setForm({
      ...form,
      district:e.target.value
    })
  }

  const submitAddress=(e)=>{
    e.preventDefault()

    if(!form.name || !form.phone){
      alert("请填写姓名和电话")
      return
    }

    const newAddress={
      ...form,
      id:Date.now()
    }

    let newList=[...addresses]

    if(form.is_default){
      newList=newList.map(a=>({
        ...a,
        is_default:false
      }))
    }

    newList.push(newAddress)

    setAddresses(newList)

    setForm({
      name:"",
      phone:"",
      province:"",
      city:"",
      district:"",
      detail:"",
      is_default:false
    })
  }

  const deleteAddress=(id)=>{
    const list=addresses.filter(a=>a.id!==id)
    setAddresses(list)
  }

  const setDefault=(id)=>{
    const list=addresses.map(a=>({
      ...a,
      is_default:a.id===id
    }))
    setAddresses(list)
  }

  return (

<div style={{padding:"30px"}}>

<h2>新增收货地址</h2>

<form onSubmit={submitAddress}>

<div>

<label>收货人</label>

<input
name="name"
value={form.name}
onChange={handleChange}
/>

</div>

<div>

<label>手机号</label>

<input
name="phone"
value={form.phone}
onChange={handleChange}
/>

</div>

<div>

<label>省</label>

<select
value={form.province}
onChange={handleProvince}
>

<option value="">选择省</option>

{Object.entries(provinces).map(([code,name])=>(
<option key={code} value={code}>{name}</option>
))}

</select>

</div>

<div>

<label>市</label>

<select
value={form.city}
onChange={handleCity}
>

<option value="">选择市</option>

{Object.entries(cities).map(([code,name])=>(
<option key={code} value={code}>{name}</option>
))}

</select>

</div>

<div>

<label>区</label>

<select
value={form.district}
onChange={handleDistrict}
>

<option value="">选择区</option>

{Object.entries(districts).map(([code,name])=>(
<option key={code} value={code}>{name}</option>
))}

</select>

</div>

<div>

<label>详细地址</label>

<input
name="detail"
value={form.detail}
onChange={handleChange}
/>

</div>

<div>

<label>

<input
type="checkbox"
name="is_default"
checked={form.is_default}
onChange={handleChange}
/>

设为默认地址

</label>

</div>

<button type="submit">保存地址</button>

</form>

<hr/>

<h2>地址列表</h2>

{addresses.length===0 && <p>暂无地址</p>}

{addresses.map(addr=>(

<div
key={addr.id}
style={{
border:"1px solid #ddd",
padding:"10px",
marginBottom:"10px"
}}
>

<p>

<strong>{addr.name}</strong>
{addr.is_default && (
<span style={{color:"red",marginLeft:"10px"}}>
默认
</span>
)}

</p>

<p>{addr.phone}</p>

<p>

{provinces[addr.province]}{" "}
{cities[addr.city]}{" "}
{districts[addr.district]}

</p>

<p>{addr.detail}</p>

<button onClick={()=>setDefault(addr.id)}>
设为默认
</button>

<button
style={{marginLeft:"10px"}}
onClick={()=>deleteAddress(addr.id)}
>
删除
</button>

</div>

))}

</div>

)


}
