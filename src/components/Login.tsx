import { ErrorMessage, Field, Formik, Form } from 'formik';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Yup from "yup";
import { useAccount } from '../context/usersContext';
import { toast, ToastContainer } from 'react-toastify';

export const Login = () => {

    const [typeInput, setTypeInput] = useState(true);
    const { loading, handleLogin } = useAccount();
    return (
        <>
            <ToastContainer />
            <div className="red-400">
                <div className="form_Login w-[30%] dark:border-none  mx-auto rounded-md  dark:text-white
                 dark:bg-[#37415197] sm:3/4 animate__animated animate__fadeIn bg-white form    my-9 drop-shadow-2xl ">

                    <div className="login bg-white dark:text-white dark:bg-[#37415197] z-20 relative rounded-md ">
                        <div className="flex item-center justify-center flex-col">

                            <div className="">
                                <h1 className=" text-gray-600 dark:text-white  block p-2  text-2xl text-center font-sans font-medium">
                                    Iniciar sesión
                                </h1>
                            </div>
                        </div>

                        <div className="descripcion">
                            <p
                                className="title text-gray-600 dark:text-white text-base font-sans  mt-6 mb-2  mx-3"
                            >
                                Ingrese sus datos para comenzar
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-1">
                            <div className="">
                                <Formik
                                    initialValues={{
                                        email: "",
                                        password: "",
                                    }}
                                    validationSchema={Yup.object({
                                        email: Yup.string()
                                            .email("El email no es valido")
                                            .required("El campo no puede estar vacio"),
                                        password: Yup.string().required(
                                            "El campo no puede estar vacio"
                                        ),
                                    })}
                                    onSubmit={async (values) => {

                                        let response = await handleLogin(values)

                                        if (response?.status != 200) {

                                            toast.error(response?.message, { position: 'top-left', theme: "dark", })
                                            return
                                        }

                                        window.location.href = "/comunity";
                                    }}
                                >
                                    <Form>
                                        <div
                                            className="Fiel-email border
                                             bg-white dark:bg-transparent dark:border-[#fcfcfc] flex items-center mx-2 my-1
                                    border-solid border-slate-300 rounded transition-200
                             "
                                        >

                                            <div className="email w-full">
                                                <Field
                                                    type="email"
                                                    name="email"
                                                    placeholder="Correo electronico"
                                                    className="w-full p-2 block
                                         outline-none dark:bg-transparent dark:text-white "
                                                />
                                            </div>
                                        </div>
                                        <div className="error">
                                            <ErrorMessage
                                                component="p"
                                                className="mx-2 block text-red-600
                                animate__animated animate__fadeInUp "
                                                name="email"

                                            />
                                        </div>

                                        <div
                                            className="Fiel-password border dark:bg-transparent  bg-white flex items-center mx-2 mt-6
                           border-solid  border-slate-300 rounded"
                                        >


                                            <div className=" w-full">
                                                <Field
                                                    type={typeInput === true ? "password" : "text"}
                                                    name="password"
                                                    placeholder="Contraseña"
                                                    className="w-full p-2 block outline-none dark:bg-transparent bg-white"
                                                    autoComplete="on"
                                                />
                                            </div>
                                            <div
                                                className="passEye 
                                 py-2 px-2 text-gray-400
                                 cursor-pointer
                                "


                                            >

                                            </div>
                                        </div>

                                        <div className="error">
                                            <ErrorMessage
                                                component="p"
                                                className="mx-2 block text-red-600
                                animate__animated animate__fadeInUp"
                                                name="password"
                                            />
                                        </div>

                                        <div className="flex justify-between m-3">


                                        </div>


                                        <div className="button w-full relative">

                                        </div>

                                        {
                                            loading ? (
                                                <button
                                                    className=" bg-[#009AFA] w-[80%] mx-auto p-2 block cursor-pointer  rounded-3xl"
                                                >
                                                    Cargando..
                                                </button>
                                            ) : (<button
                                                type="submit"
                                                className=" bg-[#009AFA] w-[80%] mx-auto p-2 block cursor-pointer  rounded-3xl"
                                            >
                                                Iniciar session
                                            </button>)
                                        }

                                        <div
                                            className="ajuste-cuenta   flex justify-start mt-4 mx-2 mb-2
                            "
                                        >
                                            <p>¿No tienes cuenta?</p>
                                            <Link to="/signup">
                                                <p className="text-[#0099FF] mb-3 ml-3">Crear cuenta</p>
                                            </Link>
                                        </div>
                                    </Form>
                                </Formik>
                            </div>


                        </div>

                    </div>
                </div>
            </div >
        </>
    )
}
