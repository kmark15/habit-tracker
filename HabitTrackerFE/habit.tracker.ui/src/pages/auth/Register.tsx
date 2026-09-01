import { useState } from "react";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage, type FormikHelpers } from "formik";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "@/layout/AuthLayout";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/HabitTracker_icon_transparent.png";
import { useRegisterMutation } from "@/services/authApi";
import toast from "react-hot-toast";
import { Textbox } from "@/components/common/Textbox";

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Register = () => {
  const navigate = useNavigate();
  const [register, result] = useRegisterMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const initialValues: RegisterFormValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const registerValidationSchema = Yup.object({
    name: Yup.string()
      .min(2, "Full name must be at least 2 characters")
      .required("Full name is required"),

    email: Yup.string()
      .email("Please enter a valid email address")
      .required("Email is required"),

    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Please confirm your password"),
  });

  const handleSubmit = async (
    values: RegisterFormValues,
    { setSubmitting }: FormikHelpers<RegisterFormValues>,
  ) => {
    try {
      await register({
        name: values.name,
        email: values.email,
        password: values.password,
      }).unwrap();

      toast.success("Registered successfully");

      navigate("/login");
    } catch (error) {
      console.error("Register Error:", error);
      toast.error("Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="glass-card p-6 sm:p-8">
        {/* =========================
            LOGO
        ========================== */}
        <div className="flex justify-center">
          <img src={logo} width={60} height={60} alt="Habit Tracker Logo" />
        </div>

        {/* =========================
            HEADING
        ========================== */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Start your journey to become better
          </p>
        </div>

        {/* =========================
            FORMIK
        ========================== */}
        <Formik
          initialValues={initialValues}
          validationSchema={registerValidationSchema}
          onSubmit={handleSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            isSubmitting,
          }) => (
            <Form className="space-y-5">
              {/* =========================
                  FULL NAME
              ========================== */}
              {/* <div>
                <label
                  htmlFor="name"
                  className="
                    mb-2 block
                    text-sm font-medium
                    text-[var(--text-primary)]
                  "
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`
                    w-full rounded-lg
                    border
                    bg-[var(--surface)]
                    px-4 py-3
                    text-sm
                    text-[var(--text-primary)]
                    outline-none
                    placeholder:text-[var(--text-muted)]
                    transition

                    focus:border-[var(--primary)]
                    focus:ring-2
                    focus:ring-[var(--primary)]/20

                    ${
                      touched.name && errors.name
                        ? "border-[var(--danger)]"
                        : "border-[var(--border)]"
                    }
                  `}
                />

                <ErrorMessage
                  name="name"
                  component="p"
                  className="mt-1 text-xs text-[var(--danger)]"
                />
              </div> */}

              <Textbox
                id="name"
                name="name"
                label="Full Name"
                type="text"
                placeholder="John Doe"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name ? errors.name : undefined}
              />

              {/* =========================
                  EMAIL
              ========================== */}
              {/* <div>
                <label
                  htmlFor="email"
                  className="
                    mb-2 block
                    text-sm font-medium
                    text-[var(--text-primary)]
                  "
                >
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`
                    w-full rounded-lg
                    border
                    bg-[var(--surface)]
                    px-4 py-3
                    text-sm
                    text-[var(--text-primary)]
                    outline-none
                    placeholder:text-[var(--text-muted)]
                    transition
                    focus:border-[var(--primary)]
                    focus:ring-2
                    focus:ring-[var(--primary)]/20
                    ${
                      touched.email && errors.email
                        ? "border-[var(--danger)]"
                        : "border-[var(--border)]"
                    }
                  `}
                />
                <ErrorMessage
                  name="email"
                  component="p"
                  className="mt-1 text-xs text-[var(--danger)]"
                />
              </div> */}
              <Textbox
                id="email"
                name="email"
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email ? errors.email : undefined}
              />

              {/* =========================
                  PASSWORD
              ========================== */}
              <div>
                <label
                  htmlFor="password"
                  className="
                    mb-2 block
                    text-sm font-medium
                    text-[var(--text-primary)]
                  "
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`
                      w-full rounded-lg
                      border
                      bg-[var(--surface)]
                      px-4 py-3 pr-12
                      text-sm
                      text-[var(--text-primary)]
                      outline-none
                      placeholder:text-[var(--text-muted)]
                      transition
                      focus:border-[var(--primary)]
                      focus:ring-2
                      focus:ring-[var(--primary)]/20
                      ${
                        touched.password && errors.password
                          ? "border-[var(--danger)]"
                          : "border-[var(--border)]"
                      }
                    `}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((previous) => !previous)}
                    className="
                      absolute
                      right-3
                      top-1/2
                      -translate-y-1/2
                      text-[var(--text-muted)]
                      transition
                      hover:text-[var(--text-primary)]
                    "
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <ErrorMessage
                  name="password"
                  component="p"
                  className="mt-1 text-xs text-[var(--danger)]"
                />
              </div>

              {/* =========================
                  CONFIRM PASSWORD
              ========================== */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="
                    mb-2 block
                    text-sm font-medium
                    text-[var(--text-primary)]
                  "
                >
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••••"
                    value={values.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`
                      w-full rounded-lg
                      border
                      bg-[var(--surface)]
                      px-4 py-3 pr-12
                      text-sm
                      text-[var(--text-primary)]
                      outline-none
                      placeholder:text-[var(--text-muted)]
                      transition
                      focus:border-[var(--primary)]
                      focus:ring-2
                      focus:ring-[var(--primary)]/20

                      ${
                        touched.confirmPassword && errors.confirmPassword
                          ? "border-[var(--danger)]"
                          : "border-[var(--border)]"
                      }
                    `}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((previous) => !previous)
                    }
                    className="
                      absolute
                      right-3
                      top-1/2
                      -translate-y-1/2
                      text-[var(--text-muted)]
                      transition
                      hover:text-[var(--text-primary)]
                    "
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                <ErrorMessage
                  name="confirmPassword"
                  component="p"
                  className="mt-1 text-xs text-[var(--danger)]"
                />
              </div>

              {/* =========================
                  REGISTER BUTTON
              ========================== */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  w-full
                  rounded-lg
                  bg-[var(--primary)]
                  py-3
                  text-sm font-medium
                  text-white
                  transition
                  hover:bg-[var(--primary-hover)]
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[var(--primary)]/30
                "
              >
                {isSubmitting ? "Creating Account..." : "Register"}
              </button>
            </Form>
          )}
        </Formik>

        {/* =========================
            LOGIN LINK
        ========================== */}
        <p className="mt-7 text-center text-sm text-[var(--text-secondary)]">
          Already have an account?{" "}
          <button
            type="button"
            className="
              font-medium
              text-[var(--primary)]
              transition
              hover:text-[var(--primary-hover)]
              cursor-pointer
            "
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Register;
