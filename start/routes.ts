import router from '@adonisjs/core/services/router'

// 1. 3333 기본 주소
router.get('/', async () => {
  return { 
    status: 'success', 
    message: 'Master for ACTFL-Korean 백엔드 서버가 정상 작동 중입니다! 🚀' 
  }
})

// 2. 3333/api/test 주소
router.get('/api/test', async () => {
  return {
    student: '홍길동',
    level: 'Novice High',
    message: '프론트엔드와 백엔드가 성공적으로 연결되었습니다!'
  }
})