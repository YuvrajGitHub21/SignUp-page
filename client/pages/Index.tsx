import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RegisterRequest, RegisterResponse } from "@shared/api";
import { useState } from "react";

export default function Index() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const requestData: RegisterRequest = {
        email,
        password,
      };

      const response = await fetch(`${process.env.API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      const data: RegisterResponse = await response.json();

      if (data.success) {
        console.log("User created:", data.user);
        alert(`User created successfully! Welcome, ${data.user?.email}`);

        // Reset form
        setEmail("");
        setPassword("");
      } else {
        alert(data.message || "Error creating user. Please try again.");
      }
    } catch (error) {
      console.error("Error creating user:", error);
      alert("Error creating user. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-screen bg-white flex relative overflow-hidden">
      {/* Left side - Decorative content */}
      <div className="hidden lg:flex flex-1 relative">
        {/* Background blur elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-[465px] h-[397px] rounded-full bg-blue-100 blur-[80px] opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-[342px] h-[342px] rounded-full bg-blue-200 blur-[115px] opacity-60"></div>
        </div>

        {/* Main content card stack */}
        <div className="absolute left-[275px] top-[140px] w-[252px] h-[318px]">
          {/* Background card rotated */}
          <div className="absolute inset-0 w-full h-full rounded-3xl border border-black/10 bg-gradient-to-br from-blue-100 to-purple-100 transform rotate-[6.554deg]"></div>
          {/* Front card */}
          <div className="absolute left-1 top-2 w-full h-full rounded-3xl border border-black/10 bg-white backdrop-blur-sm shadow-lg">
            {/* Check circle icon */}
            <div className="absolute top-4 right-4 w-6 h-6">
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1ZM17.2071 9.70711C17.5976 9.31658 17.5976 8.68342 17.2071 8.29289C16.8166 7.90237 16.1834 7.90237 15.7929 8.29289L10.5 13.5858L8.20711 11.2929C7.81658 10.9024 7.18342 10.9024 6.79289 11.2929C6.40237 11.6834 6.40237 12.3166 6.79289 12.7071L9.79289 15.7071C10.1834 16.0976 10.8166 16.0976 11.2071 15.7071L17.2071 9.70711Z"
                  fill="#258750"
                />
              </svg>
            </div>

            {/* Blue rounded rectangle */}
            <div className="absolute left-8 top-16 w-[185px] h-[130px] rounded-2xl bg-blue-100"></div>

            {/* Security shield icon */}
            <div className="absolute left-12 top-20 w-16 h-24 text-blue-400">
              <svg viewBox="0 0 67 94" fill="none" className="w-full h-full">
                <g clipPath="url(#clip0_2641_14806)">
                  <path
                    d="M33.5 80.1898V93.5464L51.6857 70.2102L33.5 80.1898Z"
                    stroke="#91ACC8"
                    strokeWidth="1.8144"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M33.5 93.5464L52.3406 83.6172L51.6857 70.2102"
                    stroke="#91ACC8"
                    strokeWidth="1.8144"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M66.547 31.5516L56.3711 7.71143"
                    stroke="#91ACC8"
                    strokeWidth="1.8144"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M37.0767 35.8863L56.3707 7.71152L41.812 0.453613L33.5 29.2332L37.0767 35.8863ZM37.0767 35.8863L33.5 60.533"
                    stroke="#91ACC8"
                    strokeWidth="1.8144"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>
            </div>

            {/* Decorative folder/document icon */}
            <div className="absolute right-6 bottom-6 w-32 h-24">
              <svg viewBox="0 0 139 107" fill="none" className="w-full h-full">
                <path
                  d="M18.4784 106.561C12.1619 106.561 7.03516 101.432 7.03516 95.1142V6.99542C7.03516 3.35988 9.95544 0.438477 13.5896 0.438477H27.023C28.9266 0.438477 30.7869 1.04439 32.3227 2.16968L41.5379 8.87815C43.0738 10.0034 44.9341 10.6094 46.8377 10.6094H116.578C120.192 10.6094 123.133 13.5307 123.133 17.1663V26.32C123.111 26.2984 65.9602 106.561 18.4784 106.561Z"
                  fill="#0073EA"
                />
                <path
                  d="M98.3062 12.2788H30.5984C23.839 12.2788 18.3594 17.7762 18.3594 24.5575V68.6046C18.3594 75.3859 23.839 80.8833 30.5984 80.8833H98.3062C105.066 80.8833 110.545 75.3859 110.545 68.6046V24.5575C110.545 17.7762 105.066 12.2788 98.3062 12.2788Z"
                  fill="white"
                  fillOpacity="0.32"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Decorative curved lines */}
        <div className="absolute right-12 top-32">
          <svg width="147" height="123" viewBox="0 0 147 123" fill="none">
            <path
              d="M54.5 7.99954C83 -7.00098 150.09 0.513069 145.701 45.8941C141.318 91.2094 66.3066 105.225 1 122.126"
              stroke="black"
              strokeOpacity="0.44"
              strokeDasharray="2 2"
            />
          </svg>
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-24 left-20 max-w-md text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-2 font-roboto">
            Proof of identity, made simple.
          </h2>
          <p className="text-sm text-slate-600 font-roboto">
            Easily verify your identity in seconds with our secure and seamless process.
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-[759px] bg-white relative flex flex-col">
        {/* Decorative background elements (with pointer-events disabled) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-52 right-48 w-[279px] h-[123px] rotate-[-12.4deg] opacity-80">
            <div className="absolute inset-0 rounded-full bg-pink-100 blur-[35px] opacity-50"></div>
            <div className="absolute inset-0 rounded-full bg-blue-100 blur-[27px] opacity-50 translate-x-[-20px]"></div>
          </div>
        </div>

        {/* Header with logo */}
        <div className="flex justify-center items-center gap-8 pt-20 pb-16">
          <div className="flex items-center gap-2">
            {/* Arcon logo */}
            <svg width="126" height="28" viewBox="0 0 126 28" fill="none">
              <path
                d="M37.9516 10.9901C39.5704 9.21066 41.53 8.3208 43.8304 8.3208C45.0232 8.3208 46.1201 8.62106 47.1212 9.22131C48.1223 9.82169 48.889 10.5935 49.4216 11.5369L49.7091 8.61028H53.7987V26.2983H49.7091L49.4216 23.3396C48.889 24.283 48.1223 25.0548 47.1212 25.655C46.1201 26.2554 45.0232 26.5556 43.8304 26.5556C41.53 26.5556 39.5704 25.6658 37.9516 23.8862C36.3328 22.0853 35.5234 19.9306 35.5234 17.4221C35.5234 14.9136 36.3328 12.7696 37.9516 10.9901ZM41.4021 20.7025C42.2967 21.6243 43.3831 22.0853 44.661 22.0853C45.9604 22.0853 47.0573 21.6351 47.9518 20.7346C48.8464 19.8126 49.2938 18.7085 49.2938 17.4221C49.2938 16.1358 48.8464 15.0423 47.9518 14.1418C47.0573 13.2198 45.9604 12.7589 44.661 12.7589C43.3831 12.7589 42.2967 13.2198 41.4021 14.1418C40.5076 15.0423 40.0603 16.1358 40.0603 17.4221C40.0603 18.7085 40.5076 19.802 41.4021 20.7025ZM57.5403 8.61028H61.6298L61.9494 11.1509C62.9931 9.37144 64.729 8.48171 67.1572 8.48171C67.7749 8.48171 68.3074 8.52456 68.7547 8.61028L67.8281 12.9519C67.5725 12.9091 67.3915 12.8875 67.285 12.8875C65.794 12.8875 64.548 13.3485 63.5468 14.2705C62.5457 15.1709 62.0453 16.7038 62.0453 18.8693V26.2983H57.5403V8.61028ZM73.0891 11.0223C74.8357 9.24274 76.9551 8.35301 79.4471 8.35301C80.9381 8.35301 82.3333 8.70677 83.6325 9.4143C84.9319 10.1004 86.0075 11.033 86.8595 12.2122L83.1533 14.6885C82.2374 13.5308 81.0021 12.9519 79.4471 12.9519C78.2118 12.9519 77.1574 13.3914 76.2841 14.2705C75.4109 15.1494 74.9741 16.2107 74.9741 17.4543C74.9741 18.7193 75.4109 19.7912 76.2841 20.6703C77.1574 21.5494 78.2118 21.9888 79.4471 21.9888C81.0872 21.9888 82.3439 21.3456 83.2172 20.0593L86.9553 22.5677C86.1247 23.7899 85.049 24.7653 83.7284 25.4943C82.4079 26.2232 80.9808 26.5878 79.4471 26.5878C76.9551 26.5878 74.8251 25.6979 73.0571 23.9184C71.3106 22.1175 70.4373 19.9628 70.4373 17.4543C70.4373 14.9458 71.3213 12.8018 73.0891 11.0223ZM91.4977 11.0223C93.2443 9.24274 95.3636 8.35301 97.8558 8.35301C100.348 8.35301 102.478 9.25352 104.246 11.0544C106.035 12.834 106.929 14.9672 106.929 17.4543C106.929 19.9628 106.046 22.1068 104.278 23.8862C102.488 25.6873 100.348 26.5878 97.8558 26.5878C95.3636 26.5878 93.2336 25.6979 91.4658 23.9184C89.7191 22.1175 88.8459 19.9628 88.8459 17.4543C88.8459 14.9458 89.7298 12.8018 91.4977 11.0223ZM93.3828 17.4543C93.3828 18.7193 93.8194 19.7912 94.6927 20.6703C95.566 21.5494 96.6203 21.9888 97.8558 21.9888C99.1124 21.9888 100.177 21.5494 101.051 20.6703C101.924 19.7912 102.361 18.7193 102.361 17.4543C102.361 16.2107 101.924 15.1494 101.051 14.2705C100.177 13.3914 99.1124 12.9519 97.8558 12.9519C96.6203 12.9519 95.566 13.3914 94.6927 14.2705C93.8194 15.1494 93.3828 16.2107 93.3828 17.4543ZM109.802 26.2983V8.61028H113.892L114.179 11.1831C114.69 10.3255 115.361 9.63936 116.192 9.12482C117.044 8.58885 118.002 8.3208 119.067 8.3208C121.197 8.3208 122.88 9.06053 124.116 10.5399C125.372 12.0192 126 14.2597 126 17.2614V26.2983H121.527V17.2614C121.527 15.782 121.176 14.6671 120.473 13.9167C119.792 13.1449 118.94 12.7589 117.917 12.7589C116.873 12.7589 116.011 13.1449 115.329 13.9167C114.648 14.6671 114.307 15.782 114.307 17.2614V26.2983H109.802Z"
                fill="#323238"
              />
              <path
                d="M27.3723 22.6039C27.9964 23.7209 27.189 25.097 25.9095 25.097H4.88702C3.6005 25.097 2.79387 23.7073 3.43201 22.5902L14.0587 3.98729C14.7055 2.85516 16.3405 2.86285 16.9765 4.00102L27.3723 22.6039Z"
                stroke="#D83A52"
                strokeWidth="4.5177"
              />
            </svg>
          </div>
        </div>

        {/* Form container */}
        <div className="flex-1 flex items-center justify-center px-6 lg:px-20">
          <div className="w-full max-w-[360px]">
            {/* Heading */}
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold text-slate-800 mb-2 font-roboto">
                Welcome back!
              </h1>
              <p className="text-sm text-slate-600 font-roboto">
                Enter your credentials to create your account.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 font-roboto">
                  Mobile Number Or Email Address
                </label>
                <Input
                  type="email"
                  placeholder="Enter mobile number or email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-[54px] px-3 text-base border-slate-300 placeholder:text-slate-500"
                />
              </div>

              {/* Password field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 font-roboto">
                  Password
                </label>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-[54px] px-3 text-base border-slate-300 placeholder:text-slate-500"
                />
              </div>

              {/* Submit button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base font-roboto"
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
