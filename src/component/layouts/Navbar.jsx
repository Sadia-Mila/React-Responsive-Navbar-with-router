import React, { useState } from "react";
import Image from "../Image";
import logo from "/src/assets/Logo.png";
import Container from "../Container";
import Flex from "../Flex";
import { FaBars } from "react-icons/fa";
import { Link } from "react-router";
import { HiMiniBars3BottomLeft } from "react-icons/hi2";
import { FaSearch, FaUser } from "react-icons/fa";
import Heading from "../Heading";
import { GoTriangleDown } from "react-icons/go";
import { FaCartShopping } from "react-icons/fa6";

const Navbar = () => {
    const [resNav, setResNav] = useState('flase')
    
//toggleBtn
    const toggleBtn = (()=>{
        setResNav(!resNav)
    })



  return (
    <>
      <div className="py-4 ">
        <Container>
          <div className={"flex justify-between"}>
            <Link to={"/"}>
            <Image imgSrc={logo} imgAlt={logo} />
            </Link>
            <div className=" lg:m-auto">
             {/* Desktop View */}
                <ul className={"lg:flex lg:gap-x-8 hidden"}>
                    <Link to={"/"}>
                    <li>Home</li>
                    </Link>
                    <Link to={"/shop"}>
                    <li>Shop</li>
                    </Link>
                    <Link to={"/about"}>
                    <li>About</li>
                    </Link>
                    <Link to={"/contacts"}>
                    <li>Contacts</li>
                    </Link>
                    <Link to={"/journal"}>
                    <li>Journal</li>
                    </Link>
                    
                </ul>
                {/* Desktop View */}
                {/* Mobile View */}
                <div className="justify-end">
                    <button className={"lg:hidden py-2 px-4 bg-amber-400 text-white rounded-lg font-2xl"} onClick={toggleBtn}><FaBars/></button>
                {resNav && 
                <ul className={"lg:hidden "}>
                    <li>Home</li>
                    <li>Shop</li>
                    <li>About</li>
                    <li>Contacts</li>
                    <li>Journal</li>
                    <li> Mobile</li>
                </ul>
                }

                </div>
                
                {/* Mobile View */}
            </div>
                
          </div>
        </Container>
      </div>
      <div className="py-6 bg-[#F5F5F3]">
        <Container>
            <Flex className={"justify-between"}>
                <div className="flex items-center gap-x-3">
                    <button><HiMiniBars3BottomLeft/></button>
                    <Heading text={"Shop by Category"} as={"h5"}/>

                </div>
                <div className="flex items-center relative">
                    <input className="w-[600px] bg-white py-3 px-6" type="text" placeholder={"Search Products"} />
                    <FaSearch className="absolute top-1/2 right-6 -translate-1/2"/>
                </div>
                <div className="flex gap-x-8">
                    <div className="flex gap-x-2">
                        <FaUser/>
                        <GoTriangleDown/>
                    </div>
                    <FaCartShopping/>
                </div>

            </Flex>

        </Container>
      </div>
    </>
  );
};

export default Navbar;
