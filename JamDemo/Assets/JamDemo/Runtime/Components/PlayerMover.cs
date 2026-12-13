using UnityEngine;

using UnityEngine.InputSystem;


namespace JamDemo

{

    /// <summary>Input System "Move" aksiyonuyla (klavye + gamepad) CharacterController'ı yürütür.</summary>

    [RequireComponent(typeof(CharacterController))]

    public class PlayerMover : MonoBehaviour

    {

        [SerializeField] InputActionReference moveAction;

        [SerializeField] InputActionReference jumpAction;

        [SerializeField, Min(0f)] float speed = 6f;

        [SerializeField] float gravity = -20f;

        [SerializeField, Min(0f)] float turnSpeed = 15f;

        [Tooltip("Zıplama yüksekliği (birim).")]

        [SerializeField, Min(0f)] float jumpHeight = 1.5f;


        [Tooltip("Altında hiç zemin yoksa oyun başında otomatik bir zemin (Plane) oluşturur.")]

        [SerializeField] bool createGroundIfMissing = true;

        [SerializeField, Min(1f)] float autoGroundSize = 50f;


        CharacterController controller;

        InputAction action;

        InputAction jump;

        float verticalVelocity;

        float lastGroundedTime = float.NegativeInfinity;

        float lastJumpPressTime = float.NegativeInfinity;

        const float jumpGraceTime = 0.15f;

        bool groundedByMove;

        Vector3 startPosition;


        void Awake()

        {

            controller = GetComponent<CharacterController>();

            startPosition = transform.position;

            if (createGroundIfMissing) EnsureGround();

            action = moveAction != null ? moveAction.action : InputSystem.actions?.FindAction("Player/Move");

            jump = jumpAction != null ? jumpAction.action : InputSystem.actions?.FindAction("Player/Jump");

            if (jump == null) Debug.LogWarning("[PlayerMover] Jump aksiyonu bulunamadı; doğrudan boşluk tuşu kullanılacak.", this);

        }


        void OnEnable()

        {

            action?.Enable();

            jump?.Enable();

        }


        void Update()

        {

            Vector2 input = action != null ? action.ReadValue<Vector2>() : Vector2.zero;

            Vector3 move = new Vector3(input.x, 0f, input.y);

            if (move.sqrMagnitude > 1f) move.Normalize();


            // Zemin: son Move'un çarpışma bayrağı, isGrounded ve kısa bir aşağı ışın birlikte denenir.

            bool grounded = groundedByMove || controller.isGrounded || ProbeGround();

            if (grounded)

            {

                lastGroundedTime = Time.time;

                if (verticalVelocity < 0f) verticalVelocity = -2f;

            }


            // Basışı her karede oku ve kısa süre hatırla (isGrounded titreyebilir).

            if (JumpPressedThisFrame()) lastJumpPressTime = Time.time;


            bool canJump = Time.time - lastGroundedTime <= jumpGraceTime;

            bool wantsJump = Time.time - lastJumpPressTime <= jumpGraceTime;

            if (canJump && wantsJump)

            {

                // v = sqrt(2 * h * |g|)

                verticalVelocity = Mathf.Sqrt(2f * jumpHeight * Mathf.Abs(gravity));

                lastJumpPressTime = float.NegativeInfinity;

                lastGroundedTime = float.NegativeInfinity;

            }


            verticalVelocity += gravity * Time.deltaTime;


            var flags = controller.Move((move * speed + Vector3.up * verticalVelocity) * Time.deltaTime);

            groundedByMove = (flags & CollisionFlags.Below) != 0;


            // Dünyanın dışına düştüyse başlangıç noktasına dön.

            if (transform.position.y < -30f) ResetToStart();


            if (move.sqrMagnitude > 0.01f)

            {

                Quaternion look = Quaternion.LookRotation(move);

                transform.rotation = Quaternion.Slerp(transform.rotation, look, turnSpeed * Time.deltaTime);

            }

        }


        void EnsureGround()

        {

            Vector3 center = transform.TransformPoint(controller.center);

            // Kendi collider'ımız dışında altta bir şey var mı?

            var hits = Physics.RaycastAll(center, Vector3.down, 200f, Physics.AllLayers, QueryTriggerInteraction.Ignore);

            foreach (var h in hits)

                if (h.collider.transform != transform && !h.collider.transform.IsChildOf(transform)) return;


            float feetY = center.y - controller.height * 0.5f;

            var ground = GameObject.CreatePrimitive(PrimitiveType.Plane); // Plane 10x10 birim

            ground.name = "AutoGround";

            ground.transform.position = new Vector3(center.x, feetY, center.z);

            ground.transform.localScale = new Vector3(autoGroundSize / 10f, 1f, autoGroundSize / 10f);

            Debug.Log("[PlayerMover] Altında zemin yoktu, otomatik 'AutoGround' oluşturuldu.", ground);

        }


        bool ProbeGround()

        {

            // Kapsülün altından kısa bir küre taraması (kendi collider'ını yok sayar).

            float radius = controller.radius * 0.9f;

            Vector3 origin = transform.TransformPoint(controller.center) + Vector3.down * (controller.height * 0.5f - controller.radius);

            return Physics.SphereCast(origin, radius, Vector3.down, out _, controller.skinWidth + 0.15f,

              Physics.AllLayers, QueryTriggerInteraction.Ignore);

        }


        void ResetToStart()

        {

            controller.enabled = false;

            transform.position = startPosition;

            controller.enabled = true;

            verticalVelocity = 0f;

        }


        bool JumpPressedThisFrame()

        {

            if (jump != null) return jump.WasPressedThisFrame();

            // Jump aksiyonu bulunamazsa doğrudan boşluk tuşuna düş.

            return Keyboard.current != null && Keyboard.current.spaceKey.wasPressedThisFrame;

        }

    }

}