"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";

const PractiseForm = () => {
  const [form, setForm] = useState({
    name: "",
    number: "",
    email: "",
    message: "",
  });
  const [data, setData] = useState(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("done");
    setData(form);
    setForm({
      name: "",
      number: "",
      email: "",
      message: "",
    });
  };
  const editData = () => {
    setForm({
      name: data.name,
      number: data.number,
      email: data.email,
      message: data.message,
    });
  };
  const deleteData = () => {
    setForm({
      name: "",
      number: "",
      email: "",
      message: "",
    });
    setData(null);
  };
  return (
    <div className="bg-black">
      <form
        onSubmit={handleSubmit}
        className="h-screen w-full text-white flex   justify-center items-center "
      >
        <div className="flex flex-col gap-5" action="/">
          <div className="flex gap-3">
            <label className="text-white font-bold" htmlFor="">
              Full Name :
            </label>
            <input
              className="bg-white text-black outline-none pl-1 font-semibold"
              type="text"
              placeholder="name"
              id="name"
              value={form.name}
              required
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
            />
          </div>
          <div className="flex gap-3">
            <label className="text-white font-bold" htmlFor="">
              Mobile no :
            </label>
            <div>
              <input
                onChange={(event) => {
                  if (event.target.value.length <= 10) {
                    setForm({ ...form, number: event.target.value });
                  }
                }}
                value={form.number}
                placeholder="mobile no"
                className={` ${
                  form.number.length === 10
                    ? "border-green-500"
                    : form.number.length === 0
                    ? "border-black"
                    : "border-red-600"
                } bg-white text-black border-[3px] outline-none pl-1 font-semibold `}
                type="number"
                id="phone-no"
              />
              {form.number.length === 10 || form.number.length === 0 || (
                <p className="font-semibold text-[12px] text-red-500">
                  Atleast 10 chracters compulsary 
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <label  className="text-white font-bold" htmlFor="">
              Email :
            </label>
            <input
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
              className="bg-white text-black outline-none pl-1 font-semibold"
              type="email"
              id="email"
              placeholder="e-mail"
              value={form.email}
            />
          </div>
          <textarea
            onChange={(event) =>
              setForm({...form, message: event.target.value })
            }
            className="bg-white h-[200px] outline-none p-5 text-black font-semibold "
            placeholder="description"
            type="textarea"
            value={form.message}
          ></textarea>
          <input
            className="text-black font-semibold cursor-pointer bg-white w-[70px] h-10 rounded-md"
            type="submit"
            value="Submit"
          />
        </div>
      </form>
      {data && (
        <div className="m-6 text-white  w-[400px] p-4 mx-auto    border border-gray-300 rounded">
          <div className="flex gap-5 justify-between">
            <h3 className="text-lg text-white font-semibold mb-2">
              Submitted Data:
            </h3>
            <div className="flex gap-3">
              <button onClick={editData}>edit</button>
              <button onClick={deleteData}>delete</button>
            </div>
          </div>
          <p>
            <strong>Name:</strong>
            {data.name}
          </p>
          <p>
            <strong>Phone:</strong>
            {data.number}
          </p>
          <p>
            <strong>Email:</strong>
            {data.email}
          </p>
          <p>
            <strong>Message:</strong>
            {data.message}
          </p>
        </div>
      )}
    </div>
  );
};
export default PractiseForm;
