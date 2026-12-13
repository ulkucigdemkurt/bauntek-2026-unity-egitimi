using UnityEngine;


/// <summary>

/// Objeyi başlangıç konumunun etrafında sağa-sola gidip getirir.

/// Değerler Inspector'dan değiştirilebilir.

/// </summary>

public class Patrol : MonoBehaviour

{

    [Header("Mesafe (başlangıç noktasına göre)")]

    [Tooltip("Sola ne kadar gideceği (birim).")]

    [SerializeField, Min(0f)] private float leftDistance = 2f;


    [Tooltip("Sağa ne kadar gideceği (birim).")]

    [SerializeField, Min(0f)] private float rightDistance = 2f;


    [Header("Hareket")]

    [Tooltip("Hareket hızı (birim/saniye).")]

    [SerializeField, Min(0.01f)] private float speed = 2f;


    [Tooltip("İşaretliyse objenin kendi sağ yönünü kullanır, değilse dünya X eksenini.")]

    [SerializeField] private bool useLocalRight = false;


    private Vector3 startPosition;

    private Vector3 direction;

    private float offset;      // başlangıca göre şu anki konum (- sol, + sağ)

    private int moveSign = 1;  // 1: sağa, -1: sola


    private void Start()

    {

        startPosition = transform.position;

        direction = useLocalRight ? transform.right : Vector3.right;

    }


    private void Update()

    {

        offset += moveSign * speed * Time.deltaTime;


        if (offset >= rightDistance)

        {

            offset = rightDistance;

            moveSign = -1;

        }

        else if (offset <= -leftDistance)

        {

            offset = -leftDistance;

            moveSign = 1;

        }


        transform.position = startPosition + direction * offset;

    }


    // Sahne görünümünde hareket aralığını çizer.

    private void OnDrawGizmosSelected()

    {

        Vector3 origin = Application.isPlaying ? startPosition : transform.position;

        Vector3 dir = Application.isPlaying ? direction

              : (useLocalRight ? transform.right : Vector3.right);


        Vector3 left = origin - dir * leftDistance;

        Vector3 right = origin + dir * rightDistance;


        Gizmos.color = Color.yellow;

        Gizmos.DrawLine(left, right);

        Gizmos.DrawWireSphere(left, 0.15f);

        Gizmos.DrawWireSphere(right, 0.15f);

    }

}