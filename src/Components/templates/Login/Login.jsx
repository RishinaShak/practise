import { Button, Card, Flex, Form, Input } from 'antd'
import React from 'react'
import '../../../App.css'
import CustomButton from '../../elements/CustomButton/Index'

const Login = () => {
    return (
        <div className='container'>
            <Flex
                justify='center'
                align='center'
                style={{ height: "100vh" }} 
            >
                <Card
                    title={<span style={{ textAlign: 'center', fontWeight: 'bold', fontSize: "20px" }}>Login</span>}
                    variant='borderless'
                    hoverable
                    style={{ width: 500 }}
                >
                    <Form layout='vertical' name='loginform'>
                        <Form.Item
                            label="Username:"
                            name="username"
                            rules={[{ required: true, message: "Username is required" }]}
                        >
                            <Input placeholder='Enter your username' />
                        </Form.Item>

                        <Form.Item
                            label="Password:"
                            name="password"
                            rules={[{ required: true, message: "Password is required!" }]}
                        >
                            <Input.Password placeholder='Enter your password' />
                        </Form.Item>

                        <Form.Item
                            label="Confirm Password:"
                            name="confirmpassword"
                            dependencies={['password']}
                            rules={[
                                { required: true, message: "Confirm Password is required" },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue('password') === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('Passwords do not match!'));
                                    },
                                }),
                            ]}
                            hasFeedback
                        >
                            <Input.Password placeholder='Confirm your password' />
                        </Form.Item>

                        <Form.Item  style={{ textAlign: "right" }} >
                            <CustomButton
                                htmlType='submit'
                                label="Login"
                                type="primary"

                            />  
                            <a href="">Register Now</a>
                        </Form.Item>

                    </Form>
                </Card>
            </Flex>
        </div>
    )
}

export default Login
