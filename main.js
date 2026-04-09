 function escondersenha() {
            const input = document.getElementById('password');
            const icon = document.getElementById('eyeIcon');
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'bi bi-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'bi bi-eye';
            }
        }

        function checarforca(val) {
            const segs = [1,2,3,4].map(n => document.getElementById('seg' + n));
            const label = document.getElementById('strengthLabel');
            segs.forEach(s => { s.className = 'strength-segment'; });

            if (!val) { label.textContent = ''; return; }

            let score = 0;
            if (val.length >= 8) score++;
            if (/[A-Z]/.test(val)) score++;
            if (/[0-9]/.test(val)) score++;
            if (/[^A-Za-z0-9]/.test(val)) score++;

            const levels = ['active-weak','active-weak','active-medium','active-medium','active-strong'];
            const names = ['','Fraca','Fraca','Média','Forte'];

            for (let i = 0; i < score; i++) {
                segs[i].classList.add(levels[score]);
            }
            label.textContent = score > 0 ? 'Força: ' + names[score] : '';
        }

        function formatotelefone(input) {
            let v = input.value.replace(/\D/g, '').slice(0, 11);
            if (v.length <= 10) {
                v = v.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
            } else {
                v = v.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
            }
            input.value = v;
        }

        function submithandle(e) {
            e.preventDefault();
            const errors = [];
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const phone = document.getElementById('phone').value.trim();
            const terms = document.getElementById('terms').checked;

            if (!name) errors.push('Nome completo é obrigatório');
            if (!email) errors.push('E-mail é obrigatório');
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('E-mail inválido');
            if (!password || password.length < 8) errors.push('Senha deve ter pelo menos 8 caracteres');
            if (!phone) errors.push('Telefone é obrigatório');
            if (!terms) errors.push('Você deve aceitar os termos de uso');

            if (errors.length > 0) {
                showError(errors);
                return;
            }

            const btn = document.querySelector('.btn-submit');
            btn.innerHTML = '<span class="btn-content"><i class="bi bi-check-circle"></i> Conta criada!</span>';
            btn.style.background = '#00c853';
        }

        function showError(errors) {
            const list = document.getElementById('error-list');
            list.innerHTML = errors.map(error => `<li>${error}</li>`).join('');
            document.getElementById('error-popup').style.display = 'flex';
        }

        function hideError() {
            document.getElementById('error-popup').style.display = 'none';
        }


// scroll personalizado

