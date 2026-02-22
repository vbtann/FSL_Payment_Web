import { useState } from "react";

interface FormData {
	fullName: string;
	clubName: string;
	studentId: string;
}

const Dashboard = () => {
	const [formData, setFormData] = useState<FormData>({
		fullName: "",
		clubName: "",
		studentId: "",
	});
	const [qrData, setQrData] = useState<string>("");
	const [error, setError] = useState<string>("");

	// Bank account information - Update these with your actual bank details
	const BANK_ID = "970418"; // BIDV code
	const ACCOUNT_NO = "SAB25"; // Replace with your account number
	const ACCOUNT_NAME = "CAO TAN HOANG HUY"; // Replace with your account name
	const AMOUNT = "500000"; // Leave empty if amount varies
	const TEMPLATE = "compact";

	// Function to remove Vietnamese accents
	const removeVietnameseAccents = (str: string): string => {
		const accents: { [key: string]: string } = {
			à: "a",
			á: "a",
			ả: "a",
			ã: "a",
			ạ: "a",
			ă: "a",
			ằ: "a",
			ắ: "a",
			ẳ: "a",
			ẵ: "a",
			ặ: "a",
			â: "a",
			ầ: "a",
			ấ: "a",
			ẩ: "a",
			ẫ: "a",
			ậ: "a",
			đ: "d",
			è: "e",
			é: "e",
			ẻ: "e",
			ẽ: "e",
			ẹ: "e",
			ê: "e",
			ề: "e",
			ế: "e",
			ể: "e",
			ễ: "e",
			ệ: "e",
			ì: "i",
			í: "i",
			ỉ: "i",
			ĩ: "i",
			ị: "i",
			ò: "o",
			ó: "o",
			ỏ: "o",
			õ: "o",
			ọ: "o",
			ô: "o",
			ồ: "o",
			ố: "o",
			ổ: "o",
			ỗ: "o",
			ộ: "o",
			ơ: "o",
			ờ: "o",
			ớ: "o",
			ở: "o",
			ỡ: "o",
			ợ: "o",
			ù: "u",
			ú: "u",
			ủ: "u",
			ũ: "u",
			ụ: "u",
			ư: "u",
			ừ: "u",
			ứ: "u",
			ử: "u",
			ữ: "u",
			ự: "u",
			ỳ: "y",
			ý: "y",
			ỷ: "y",
			ỹ: "y",
			ỵ: "y",
			À: "A",
			Á: "A",
			Ả: "A",
			Ã: "A",
			Ạ: "A",
			Ă: "A",
			Ằ: "A",
			Ắ: "A",
			Ẳ: "A",
			Ẵ: "A",
			Ặ: "A",
			Â: "A",
			Ầ: "A",
			Ấ: "A",
			Ẩ: "A",
			Ẫ: "A",
			Ậ: "A",
			Đ: "D",
			È: "E",
			É: "E",
			Ẻ: "E",
			Ẽ: "E",
			Ẹ: "E",
			Ê: "E",
			Ề: "E",
			Ế: "E",
			Ể: "E",
			Ễ: "E",
			Ệ: "E",
			Ì: "I",
			Í: "I",
			Ỉ: "I",
			Ĩ: "I",
			Ị: "I",
			Ò: "O",
			Ó: "O",
			Ỏ: "O",
			Õ: "O",
			Ọ: "O",
			Ô: "O",
			Ồ: "O",
			Ố: "O",
			Ổ: "O",
			Ỗ: "O",
			Ộ: "O",
			Ơ: "O",
			Ờ: "O",
			Ớ: "O",
			Ở: "O",
			Ỡ: "O",
			Ợ: "O",
			Ù: "U",
			Ú: "U",
			Ủ: "U",
			Ũ: "U",
			Ụ: "U",
			Ư: "U",
			Ừ: "U",
			Ứ: "U",
			Ử: "U",
			Ữ: "U",
			Ự: "U",
			Ỳ: "Y",
			Ý: "Y",
			Ỷ: "Y",
			Ỹ: "Y",
			Ỵ: "Y",
		};

		return str.replace(
			/[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬĐÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴ]/g,
			(char) => accents[char] || char,
		);
	};

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;

		// Clear QR code when any input changes
		setQrData("");

		if (name === "clubName") {
			// Only allow uppercase letters and max 3 characters
			const upperValue = value
				.toUpperCase()
				.replace(/[^A-Z]/g, "")
				.slice(0, 3);
			setFormData((prev) => ({ ...prev, [name]: upperValue }));
		} else if (name === "fullName") {
			// Remove Vietnamese accents and convert to uppercase
			const processedValue = removeVietnameseAccents(value).toUpperCase();
			setFormData((prev) => ({ ...prev, [name]: processedValue }));
		} else {
			setFormData((prev) => ({ ...prev, [name]: value }));
		}

		setError("");
	};

	const getShortenedName = (fullName: string): string => {
		// Remove extra spaces and split by space
		const words = fullName.trim().split(/\s+/);
		if (words.length === 0) return "";
		if (words.length === 1) return words[0];

		// Get first character of all words except the last, then append the full last word
		const initials = words
			.slice(0, -1)
			.map((word) => word.charAt(0).toUpperCase())
			.join("");
		const lastName =
			words[words.length - 1].charAt(0).toUpperCase() +
			words[words.length - 1].slice(1).toLowerCase();

		return initials + lastName;
	};

	const generateQR = () => {
		// Validation
		if (!formData.fullName.trim()) {
			setError("Vui lòng nhập họ và tên");
			return;
		}
		if (!formData.studentId.trim()) {
			setError("Vui lòng nhập mã số sinh viên");
			return;
		}
		if (formData.studentId.trim().length !== 8) {
			setError("Vui lòng nhập mã số sinh viên hợp lệ (8 ký tự)");
			return;
		}
		if (formData.clubName.length !== 3) {
			setError("Tên đội bóng phải có đúng 3 ký tự in hoa");
			return;
		}

		// Generate shortened name
		const shortenedName = getShortenedName(formData.fullName);

		// Generate transaction description
		const description = `SAB FSL26 ${formData.clubName} ${formData.studentId} ${shortenedName}`;

		// Generate VietQR format
		// Format: https://img.vietqr.io/image/[BANK_ID]-[ACCOUNT_NO]-[TEMPLATE].png?amount=[AMOUNT]&addInfo=[DESCRIPTION]&accountName=[ACCOUNT_NAME]
		const vietQRUrl = `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-${TEMPLATE}.png?amount=${AMOUNT}&addInfo=${encodeURIComponent(description)}&accountName=${encodeURIComponent(ACCOUNT_NAME)}`;

		setQrData(vietQRUrl);
		setError("");
	};

	return (
		<div className='relative w-full min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 gradient-aurora overflow-hidden'>
			{/* Animated background blobs */}
			<div className='absolute inset-0 overflow-hidden pointer-events-none'>
				<div className='absolute top-0 -left-4 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-xl animate-blob'></div>
				<div className='absolute top-0 -right-4 w-72 h-72 bg-secondary/30 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000'></div>
				<div className='absolute -bottom-8 left-20 w-72 h-72 bg-accent/30 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000'></div>
			</div>

			<div className='relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-10 animate-fadeIn my-auto'>
				{/* Header */}
				<div className='text-center mb-8'>
					<h1 className='text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2'>
						FIT SUPER LEAGUE 2026
					</h1>
					<p className='text-md text-slate-500 text-muted-foreground'>
						Phí tham gia:{" "}
						<span className='font-semibold text-primary'>
							400.000 VND
						</span>
						<br></br>
						Phí thế chân thẻ phạt:{" "}
						<span className='font-semibold text-destructive'>
							100.000 VND
						</span>
					</p>
				</div>

				{/* Form */}
				<div className='space-y-5'>
					{/* Full Name Input */}
					<div className='space-y-2'>
						<label
							htmlFor='fullName'
							className='block text-sm font-semibold text-foreground'
						>
							HỌ VÀ TÊN (In hoa, không dấu)
						</label>
						<input
							type='text'
							id='fullName'
							name='fullName'
							value={formData.fullName}
							onChange={handleInputChange}
							placeholder='Nhập họ và tên của bạn'
							className='w-full px-4 py-3 rounded-lg border-2 border-border bg-input-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200 text-foreground placeholder:text-muted-foreground'
						/>
					</div>

					{/* Student ID Input */}
					<div className='space-y-2'>
						<label
							htmlFor='studentId'
							className='block text-sm font-semibold text-foreground'
						>
							MÃ SỐ SINH VIÊN
						</label>
						<input
							type='text'
							id='studentId'
							name='studentId'
							value={formData.studentId}
							onChange={handleInputChange}
							placeholder='Nhập mã số sinh viên'
							className='w-full px-4 py-3 rounded-lg border-2 border-border bg-input-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200 text-foreground placeholder:text-muted-foreground'
						/>
					</div>

					{/* Club Name Input */}
					<div className='space-y-2'>
						<label
							htmlFor='clubName'
							className='block text-sm font-semibold text-foreground'
						>
							TÊN ĐỘI BÓNG (3 ký tự)
						</label>
						<input
							type='text'
							id='clubName'
							name='clubName'
							value={formData.clubName}
							onChange={handleInputChange}
							placeholder='ABC'
							maxLength={3}
							className='w-full px-4 py-3 rounded-lg border-2 border-border bg-input-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200 text-foreground placeholder:text-muted-foreground uppercase'
						/>
					</div>

					{/* Error Message */}
					{error && (
						<div className='bg-destructive/10 text-destructive text-sm font-medium px-4 py-3 rounded-lg border border-destructive/20 animate-fadeIn'>
							{error}
						</div>
					)}

					{/* Submit Button */}
					<button
						onClick={generateQR}
						className='w-full py-3 px-6 gradient-aurora text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-6'
					>
						Tạo Mã QR
					</button>
				</div>

				{/* QR Code Display */}
				{qrData && (
					<div className='mt-8 pt-8 border-t-2 border-border animate-fadeIn'>
						<h2 className='text-xl font-bold text-center text-foreground mb-6'>
							Quét Mã Để Thanh Toán
						</h2>

						{/* QR Code Image */}
						<div className='flex justify-center mb-6'>
							<div className='p-4 bg-white rounded-xl border-2 border-border shadow-lg'>
								<img
									src={qrData}
									alt='Payment QR Code'
									className='w-64 h-64 sm:w-72 sm:h-72'
								/>
							</div>
						</div>

						{/* Transaction Info */}
						<div className='bg-muted rounded-lg p-4 space-y-2'>
							<p className='text-md font-semibold text-foreground'>
								Nội dung chuyển khoản:
							</p>
							<p className='text-xs font-medium text-slate-500'>
								(VUI LÒNG KHÔNG ĐỔI NỘI DUNG CHUYỂN KHOẢN)
							</p>
							<p className='text-lg font-mono font-semibold text-primary break-all'>
								SAB FSL26 {formData.clubName}{" "}
								{formData.studentId}{" "}
								{getShortenedName(formData.fullName)}
							</p>
							<div className='pt-2 mt-2 border-t border-border/50 space-y-1 text-md'>
								<p className='text-muted-foreground'>
									<span className='font-medium'>
										Số tiền:
									</span>{" "}
									{Number(AMOUNT).toLocaleString("vi-VN")} VND
								</p>
								<p className='text-muted-foreground'>
									<span className='font-medium'>
										Ngân hàng:
									</span>{" "}
									BIDV
								</p>
								<p className='text-muted-foreground'>
									<span className='font-medium'>
										Tài khoản:
									</span>{" "}
									{ACCOUNT_NAME}
								</p>
							</div>
						</div>
						{/* Note */}
						<div className='mt-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-lg'>
							<p className='text-left text-lg font-bold text-red-700'>
								Lưu ý:
							</p>
							<p className='text-left text-md font-medium'>
								Bạn nhớ hoàn tất điền form để được ghi nhận
								thông tin nhé!
							</p>
						</div>
					</div>
				)}

				{/* Footer */}
				<footer className='mt-6 pt-6 border-t border-border text-center text-sm text-muted-foreground'>
					<p className='text-slate-500'>
						Mọi thắc mắc xin vui lòng liên hệ qua fanpage{" "}
						<a
							href='https://www.facebook.com/sab.ctda/'
							className='text-primary font-bold hover:underline'
						>
							SAB in HCMUS
						</a>{" "}
						hoặc email{" "}
						<span className='text-primary font-bold'>
							sab@fit.hcmus.edu.vn
						</span>
					</p>
				</footer>
			</div>
		</div>
	);
};

export default Dashboard;
