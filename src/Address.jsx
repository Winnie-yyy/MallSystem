import React, { useState } from "react";
import "./address.css";

export default function Address() {

  const [form, setForm] = useState({
    name: "",
    phone: "",
    campus: "",
    area: "",
    building: "",
    detail: "",
    is_default: false
  });

  const [addresses, setAddresses] = useState([]);

  const campusData = {
    崂山: ["北海苑", "东海苑", "南海苑", "中海苑"],
    浮山: ["文苑", "博苑", "学苑"],
    鱼山: ["海韵苑", "松竹苑"],
    西海岸: ["蓝海苑", "金沙苑", "珊瑚苑"]
  };

  const buildings = Array.from({ length: 10 }, (_, i) => i + 1);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleCampus = (e) => {
    setForm({
      ...form,
      campus: e.target.value,
      area: "",
      building: ""
    });
  };

  const handleArea = (e) => {
    setForm({
      ...form,
      area: e.target.value,
      building: ""
    });
  };

  const areas = form.campus ? campusData[form.campus] : [];

  const submitAddress = (e) => {

    e.preventDefault();

    if (!form.name || !form.phone) {
      alert("请填写姓名和手机号");
      return;
    }

    const newAddress = {
      ...form,
      id: Date.now()
    };

    let list = [...addresses];

    if (form.is_default) {
      list = list.map(a => ({
        ...a,
        is_default: false
      }));
    }

    list.push(newAddress);

    setAddresses(list);

    setForm({
      name: "",
      phone: "",
      campus: "",
      area: "",
      building: "",
      detail: "",
      is_default: false
    });

  };

  const deleteAddress = (id) => {
    setAddresses(addresses.filter(a => a.id !== id));
  };

  const setDefault = (id) => {

    const list = addresses.map(a => ({
      ...a,
      is_default: a.id === id
    }));

    setAddresses(list);

  };

  return (

<div className="address-container">

<h2 className="title">新增收货地址</h2>

<form className="address-form" onSubmit={submitAddress}>

<div className="form-row">
<label>收货人</label>
<input name="name" value={form.name} onChange={handleChange}/>
</div>

<div className="form-row">
<label>手机号</label>
<input name="phone" value={form.phone} onChange={handleChange}/>
</div>

<div className="form-row">
<label>校区</label>

<select value={form.campus} onChange={handleCampus}>

<option value="">选择校区</option>

{Object.keys(campusData).map(campus=>(
<option key={campus} value={campus}>{campus}</option>
))}

</select>

</div>

<div className="form-row">

<label>宿舍区</label>

<select value={form.area} onChange={handleArea}>

<option value="">选择宿舍区</option>

{areas.map(area=>(
<option key={area} value={area}>{area}</option>
))}

</select>

</div>

<div className="form-row">

<label>楼号</label>

<select name="building" value={form.building} onChange={handleChange}>

<option value="">选择楼号</option>

{buildings.map(b=>(
<option key={b} value={b}>{b}号楼</option>
))}

</select>

</div>

<div className="form-row">

<label>详细地址</label>

<input
name="detail"
value={form.detail}
onChange={handleChange}
placeholder="例如：302宿舍"
/>

</div>

<div className="form-checkbox">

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

<button className="save-btn">
保存地址
</button>

</form>

<h2 className="title">地址列表</h2>

{addresses.length===0 && <p>暂无地址</p>}

{addresses.map(addr=>(

<div key={addr.id} className="address-card">

<div className="address-header">

<strong>{addr.name}</strong>

{addr.is_default && (
<span className="default-tag">
默认
</span>
)}

</div>

<p>{addr.phone}</p>

<p>
{addr.campus} {addr.area} {addr.building}号楼
</p>

<p>{addr.detail}</p>

<div className="address-actions">

<button onClick={()=>setDefault(addr.id)}>
设为默认
</button>

<button onClick={()=>deleteAddress(addr.id)}>
删除
</button>

</div>

</div>

))}

</div>

  );
}