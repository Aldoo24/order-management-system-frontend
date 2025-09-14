import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { useLoginSchema } from "@/validations/useLoginSchema";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { LoginRequestType } from "@/types/auth/auth";
import { useLogin } from "@/services/auth/queries";
import { useNavigate } from "react-router-dom";
import { FormInput } from "@/components/form/formInput";
import { Eye } from 'lucide-react';
import { EyeOff } from 'lucide-react';

export default function Login() {
    const navigate = useNavigate();
    const resolver = useLoginSchema();
    const [backendErrors, setBackendErrors] = useState({email: '', password: ''});
    const [isVisible, setIsVisible] = useState(false);

    const methods = useForm({ shouldUnregister: false, resolver });
    const { handleSubmit, clearErrors, setValue } = methods;
    const { mutateAsync: login, isPending } = useLogin();

    const toggleVisibility = () => setIsVisible(!isVisible);

    const save = async (data: {
        email: string;
        password: string;
    }) => {
        const payLoad: LoginRequestType = data;
        console.log(payLoad);
        try {
            await login(payLoad);
            navigate("/");
        } catch (error: any) {
            const { errors } = error.response.data;
            setBackendErrors(errors);
        }
    }

    const changeValues = (event: any, input: any) => {
      setValue(input, event.target.value, { shouldValidate: true });
      clearErrors(input);
      setBackendErrors({...backendErrors, [input]: ''});
    }

    return (
        <div className="h-screen relative">
            <Card className="w-1/4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 min-w-80">
                <CardHeader>
                    <p className="font-semibold text-lg">Log In</p>
                </CardHeader>
                <CardBody>
                    <FormProvider {...methods}>
                        <form 
                            className="flex flex-col gap-y-10 "
                            onSubmit={handleSubmit(save)}>
                            <div className="flex flex-col gap-y-4">
                                <FormInput
                                    name="email"
                                    label="Email"
                                    type="text"
                                    onChange={(e) => changeValues(e, "email")}
                                    backendError={backendErrors.email}
                                    isRequired
                                />
                                <FormInput
                                    name="password"
                                    label="Password"
                                    onChange={(e) => changeValues(e, "password")}
                                    backendError={backendErrors.password}
                                    endContent={
                                         <button
                                            aria-label="toggle password visibility"
                                            className="focus:outline-solid outline-transparent"
                                            type="button"
                                            onClick={toggleVisibility}
                                            >
                                            {isVisible ? (
                                                <EyeOff color="#a3a3a3"/>
                                            ) : (
                                                <Eye color="#a3a3a3"/>
                                            )}
                                        </button>
                                    }
                                    type={isVisible ? "text" : "password"}
                                    isRequired/>
                            </div>
                            <Button
                                type="submit"
                                color="primary"
                                className="w-full h-12 text-md"
                                isLoading={isPending}
                            >
                                Log in
                            </Button>
                        </form>
                    </FormProvider>
                    
                </CardBody>
            </Card>
        </div>
    )
}