import { Drawer } from "antd";

const CustomDrawer = ({ edit, onClose,open, children }) => {
    return (
        <>
            
            <Drawer
                title={edit ? "Edit header": 
                    "Add header"}
                onClose={onClose}
                open={open}
                closable={true}
            >
                {children ? children : <p>No content provided.</p>}
            </Drawer>
        </>
    );
};

export default CustomDrawer;
