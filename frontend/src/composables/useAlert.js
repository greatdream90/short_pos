import Swal from 'sweetalert2'

export function useAlert() {
  const showSuccess = (message, title = 'สำเร็จ!') => {
    return Swal.fire({
      icon: 'success',
      title,
      text: message,
      confirmButtonText: 'ตกลง',
      confirmButtonColor: '#22c55e',
      timer: 2000,
      timerProgressBar: true
    })
  }

  const showError = (message, title = 'เกิดข้อผิดพลาด!') => {
    return Swal.fire({
      icon: 'error',
      title,
      text: message,
      confirmButtonText: 'ตกลง',
      confirmButtonColor: '#ef4444'
    })
  }

  const showWarning = (message, title = 'คำเตือน!') => {
    return Swal.fire({
      icon: 'warning',
      title,
      text: message,
      confirmButtonText: 'ตกลง',
      confirmButtonColor: '#f59e0b'
    })
  }

  const showConfirm = (message, title = 'ยืนยันการทำงาน?') => {
    return Swal.fire({
      icon: 'question',
      title,
      text: message,
      showCancelButton: true,
      confirmButtonText: 'ยืนยัน',
      cancelButtonText: 'ยกเลิก',
      confirmButtonColor: '#22c55e',
      cancelButtonColor: '#ef4444',
      reverseButtons: true
    })
  }

  const showLoading = (message = 'กำลังประมวลผล...') => {
    Swal.fire({
      title: message,
      allowOutsideClick: false,
      allowEscapeKey: false,
      allowEnterKey: false,
      didOpen: () => {
        Swal.showLoading()
      }
    })
  }

  const closeLoading = () => {
    Swal.close()
  }

  // Aliases for backward compatibility
  const confirmDialog = showConfirm
  const successAlert = showSuccess
  const errorAlert = showError
  const warningAlert = showWarning

  const promptDialog = (message, title = 'กรุณากรอกข้อมูล') => {
    return Swal.fire({
      title,
      text: message,
      input: 'text',
      showCancelButton: true,
      confirmButtonText: 'ยืนยัน',
      cancelButtonText: 'ยกเลิก',
      confirmButtonColor: '#22c55e',
      cancelButtonColor: '#ef4444',
      reverseButtons: true,
      inputValidator: (value) => {
        if (!value) {
          return 'กรุณากรอกข้อมูล'
        }
      }
    })
  }

  return {
    showSuccess,
    showError,
    showWarning,
    showConfirm,
    showLoading,
    closeLoading,
    // Aliases
    confirmDialog,
    successAlert,
    errorAlert,
    warningAlert,
    promptDialog
  }
}
