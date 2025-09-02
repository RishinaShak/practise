/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { Flex, Form, Input, InputNumber, Popconfirm, Modal, Space, Table, Typography } from "antd";
import CustomButton from "../../../elements/CustomButton/Index";
import { CustomTypography } from "../../../elements/CustomTypography";
import CustomDrawer from "../../../modules/productDrawer";
import TextArea from "antd/es/input/TextArea";
import CustomModel from "../../../elements/CustmModel";
import ConfirmDelete from "../../../elements/CustomPopconfirm";

const ProductDetails = () => {
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [value, setValue] = useState({});
  const [isModalOpen, setIsModelOpen] = useState(false);
  const { confirm } = Modal

  const onClose = () => {
    setOpen(false);
    form.resetFields();
  }

  const showModal = (data) => {
    setValue(data)
    setIsModelOpen(true);
  }

  const handleOk = () => {
    setIsModelOpen(false);
  }

  const handleCancel = () => {
    setIsModelOpen(false);
  }

  const [form] = Form.useForm();

  useEffect(() => {
    if (value.name) {

      form.setFieldsValue({
        name: value.name,
        description: value.description,
        price: value.price,
        stock: value.stock
      });
    }
  }, [value])

  const deleteTask = (record) => {
    console.log("Deleting:", record);
  };


  const data = [
    {
      key: "1",
      name: "Redmi Note 14",
      description: "Redmi note 14",
      price: 20000,
      stock: 10,
    },
    {
      key: "2",
      name: "Samsung Flip Z10",
      description: "Samsung Flip latest model",
      price: 80000,
      stock: 10,
    },
    {
      key: "3",
      name: "Iphone S14",
      description: "iPhone S14 Pro Max",
      price: 200000,
      stock: 20,
    },
  ];

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => {
        return (
          <Space size="middle">
            <a onClick={() => showModal(record)}>View</a>
            <a onClick={() => onEditButton(record)}>Edit</a>
            <ConfirmDelete
              onConfirm={() => deleteTask(record)}
              linkText="Delete"
              title="Confirm Delete"
              description={`Do you reallly want to delete "${record.name}"?`} />
          </Space>
        );
      },
    }

  ];
  const onEditButton = (data) => {
    setValue(data)
    setEdit(true)
    setOpen(true)
  }

  const onClickButton = () => {
    setOpen(true)
    setEdit(false)
  };

  
  return (
    <Flex style={{ padding: 16 }} gap={12} vertical>
      <Flex justify="space-between" align="center">
        <CustomTypography size={3}
          title="Products List" />
        <CustomButton
          onClick={onClickButton}
          label="Add Product"
          type="primary"
        />
      </Flex>

      <Table columns={columns} dataSource={data} />

      <CustomDrawer edit={edit} open={open} onClose={onClose}>

        <Form
          form={form}
          onFinish={(values) => {
            console.log("Form submitted:", values)
          }}
          labelCol={{ span: 10 }}>
          <Form.Item
            label="Produt Name"
            name="name"
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Product Description"
            name="description">
            <TextArea rows={4} />
          </Form.Item>
          <Form.Item
            label="Product Price"
            name="price">
            <InputNumber style={{ width: "100%" }} />

          </Form.Item>

          <Form.Item
            label="Stock"
            name="stock">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item style={{ display: "flex", justifyContent: "flex-end", position: "fixed", bottom: 0, right: 10 }}>
            <CustomButton
              label="Submit"
              type="primary"
              htmlType="submit"
            />
          </Form.Item>


        </Form>
      </CustomDrawer>
      <CustomModel
        title="View Products"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        width='50%'
      >
        <Flex justify="space-between" >
          <p> Name: {value.name} </p>
          <p> Price: {value.price} </p>
          <p>Stock: {value.stock} </p>
        </Flex>
        <p>Description: {value.description}</p>

      </CustomModel>

    </Flex>

  );
};

export default ProductDetails;
